from io import BytesIO
import json
from pathlib import Path
import re
import sys
from unicodedata import normalize
from urllib.parse import urlparse
from zipfile import ZIP_DEFLATED, ZipFile

from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, Destination, NameObject
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas


INDEX_PREFIX = "https://indice-collana.invalid/"


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def convenient_text(value):
    return re.sub(r"\s+", " ", normalize("NFKC", value)).strip()


def draw_footers(writer, label):
    stream = BytesIO()
    layer = canvas.Canvas(stream, pageCompression=1)
    point_per_mm = 72 / 25.4
    left = 18 * point_per_mm
    for i, page in enumerate(writer.pages):
        width, height = (float(page.mediabox.width), float(page.mediabox.height))
        layer.setPageSize((width, height))
        if i > 0:
            right = width - left
            layer.setStrokeColor(HexColor("#c6d3e5"))
            layer.setLineWidth(0.55)
            layer.line(left, 42, right, 42)
            layer.setFont("Helvetica", 8.25)
            layer.setFillColor(HexColor("#415775"))
            layer.drawString(left, 27, label)
            layer.setFont("Helvetica-Bold", 9)
            layer.drawRightString(right, 27, str(i + 1))
        layer.showPage()
    layer.save()
    stream.seek(0)
    overlay = PdfReader(stream)
    for i in range(1, len(writer.pages)):
        writer.pages[i].merge_page(overlay.pages[i])


def public_uri(uri):
    host = urlparse(uri).hostname or ""
    return (
        uri.startswith(("https://", "http://"))
        and "." in host
        and re.fullmatch(r"[0-9.]+", host) is None
        and re.search(r"\.(?:local|test|invalid|internal|lan|localhost)$", host) is None
    )


def resolve_index_links(writer, offsets):
    moved = 0
    for page in writer.pages:
        annotations = page.get("/Annots")
        if annotations is None:
            continue
        annotations = annotations.get_object()
        for index in range(len(annotations) - 1, -1, -1):
            annotation = annotations[index].get_object()
            action = annotation.get("/A")
            if action is None or "/URI" not in action:
                continue
            uri = str(action["/URI"])
            if uri.startswith(INDEX_PREFIX):
                target = offsets.get(uri.removeprefix(INDEX_PREFIX))
                if target is None:
                    annotations.pop(index)
                    continue
                annotation.pop("/A")
                annotation[NameObject("/Dest")] = ArrayObject([
                    writer.pages[target].indirect_reference, NameObject("/Fit")
                ])
                moved += 1
            elif not public_uri(uri):
                annotations.pop(index)
    return moved


def copy_headings(writer, reader, parent, start):
    outline = reader.outline
    section_nodes = outline[1] if len(outline) > 1 and isinstance(outline[1], list) else []
    for node in section_nodes:
        if not isinstance(node, Destination):
            continue
        page = reader.get_destination_page_number(node)
        if page is not None and page >= 0:
            writer.add_outline_item(node.title, start + page, parent=parent)


def check_book(output, volume, expected_count, offsets):
    reader = PdfReader(output)
    if len(reader.pages) != expected_count or len(reader.pages) <= 2:
        raise ValueError(f"{output.name}: numero di pagine inatteso")
    texts = [page.extract_text() for page in reader.pages]
    cover = convenient_text(texts[0])
    if "Daniele Gabrvoec" not in cover or "CC BY 4.0" not in cover:
        raise ValueError(f"{output.name}: autore o licenza mancanti")
    index = convenient_text(texts[1])
    if "Indice" not in index:
        raise ValueError(f"{output.name}: indice assente")
    links = reader.pages[1].get("/Annots", [])
    toc_dests = {
        annot.get_object()["/Dest"][0].idnum
        for annot in links
        if "/Dest" in annot.get_object()
    }
    expected_dests = {reader.pages[page].indirect_reference.idnum for page in offsets.values()}
    if not expected_dests.issubset(toc_dests):
        raise ValueError(f"{output.name}: indice non collegato a tutti gli inizi di capitolo")
    root_destinations = {
        reader.get_destination_page_number(item)
        for item in reader.outline if isinstance(item, Destination)
    }
    if not {0, 1, *offsets.values()}.issubset(root_destinations):
        raise ValueError(f"{output.name}: segnalibri incompleti")

    total_exercises = 0
    for item in volume["parts"]:
        start = offsets[item["id"]]
        start_text = convenient_text(texts[start])
        if convenient_text(item["title"]) not in start_text:
            raise ValueError(f"{output.name}: titolo non estraibile a pagina {start + 1} ({item['title']})")
        if not reader.pages[start].mediabox.width or not reader.pages[start].mediabox.height:
            raise ValueError(f"{output.name}: pagina senza dimensioni")
        if item.get("exercises"):
            section = "\n".join(texts[start:start + item["pages"]])
            counts = {
                "consegne": len(re.findall(r"(?m)^Esercizio\s+[0-9]{2}\s*$", section)),
                "suggerimenti": len(re.findall(r"(?m)^Suggerimento\s*$", section)),
                "svolgimenti": len(re.findall(r"(?m)^Svolgimento\s*$", section)),
                "verifiche": len(re.findall(r"(?m)^Verifica\s*$", section)),
            }
            if any(count != item["exercises"] for count in counts.values()):
                raise ValueError(f"{output.name}: {item['id']} attesi {item['exercises']}, estratti {counts}")
            total_exercises += counts["consegne"]

    for number, page in enumerate(reader.pages):
        if number > 0 and not texts[number].rstrip().endswith(str(number + 1)):
            raise ValueError(f"{output.name}: numero stampato assente a pagina {number + 1}")
        for annotation in page.get("/Annots", []):
            action = annotation.get_object().get("/A")
            if action is not None and "/URI" in action and not public_uri(str(action["/URI"])):
                raise ValueError(f"{output.name}: collegamento non pubblico a pagina {number + 1}")

    return {"file": output.name, "pages": len(reader.pages), "exercises": total_exercises}


def assemble(volume):
    writer = PdfWriter()
    expected = 2 + sum(part["pages"] for part in volume["parts"])
    writer.add_metadata({
        "/Title": volume["title"],
        "/Author": "Daniele Gabrvoec",
        "/Subject": "Matematica applicata - " + volume["mode"] + " - CC BY 4.0",
        "/Keywords": "Matematica applicata, Daniele Gabrvoec, CC BY 4.0",
        "/Creator": "Matematica Applicata",
    })
    for source, label in [(volume["cover"], "Copertina"), (volume["index"], "Indice")]:
        start = len(writer.pages)
        reader = PdfReader(source)
        if len(reader.pages) != 1:
            raise ValueError(f"{volume['title']}: {label} occupa più di una pagina")
        writer.append(reader, import_outline=False)
        writer.add_outline_item(label, start)
    offsets = {}
    for part in volume["parts"]:
        start = len(writer.pages)
        offsets[part["id"]] = start
        reader = PdfReader(part["path"])
        writer.append(reader, import_outline=False)
        parent = writer.add_outline_item(part["title"], start)
        copy_headings(writer, reader, parent, start)
    if resolve_index_links(writer, offsets) < len(offsets):
        raise ValueError(f"{volume['title']}: collegamenti dell’indice incompleti")
    draw_footers(writer, volume["footer"])
    output = Path(volume["output"])
    with output.open("wb") as stream:
        writer.write(stream)
    return check_book(output, volume, expected, offsets)


def main():
    mode, manifest = sys.argv[1:]
    data = read_json(manifest)
    if mode == "counts":
        print(json.dumps({path: len(PdfReader(path).pages) for path in data}))
    elif mode == "assemble":
        for volume in data:
            print(json.dumps(assemble(volume), ensure_ascii=True), flush=True)
    elif mode == "zip":
        if len(data["pdfs"]) != 22:
            raise ValueError("La collana deve comprendere esattamente 22 PDF")
        output = Path(data["zip"])
        with ZipFile(output, "w", compression=ZIP_DEFLATED, compresslevel=5) as archive:
            for path in data["pdfs"]:
                pdf = Path(path)
                if not pdf.is_file() or len(PdfReader(pdf).pages) <= 2:
                    raise ValueError(f"{pdf.name} mancante o non valido")
                archive.write(pdf, pdf.name)
        with ZipFile(output, "r") as archive:
            if len(archive.infolist()) != 22 or archive.testzip() is not None:
                raise ValueError("Controllo di integrità dello ZIP fallito")
    else:
        raise ValueError(f"Modalità non riconosciuta {mode}")


if __name__ == "__main__":
    main()
