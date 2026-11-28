import MiniSearch from 'minisearch';
import { searchOptions, type SearchDocument } from './search';

let index: Promise<MiniSearch<SearchDocument>> | undefined;
self.onmessage = async ({ data }) => {
  try {
    index ??= fetch(data.indexUrl).then(async (response) => {
      if (!response.ok) throw new Error('Indice non disponibile.');
      return MiniSearch.loadJSONAsync<SearchDocument>(await response.text(), searchOptions);
    });
    const search = await index;
    const matches = search.search(data.query, {
      filter: (entry) => (!data.area || entry.area === data.area) && (!data.type || entry.type === data.type),
    });
    const familyCounts = new Map<string,number>();
    const hits = [];
    for(const hit of matches) {
      const m=/^#\/pratica\/([^/]+)\//.exec(String(hit.href));
      if(m){const count=familyCounts.get(m[1])??0;if(count>=2) continue;familyCounts.set(m[1],count+1);}
      hits.push(hit);if(hits.length===35) break;
    }
    self.postMessage({ id: data.id, hits });
  } catch {
    index = undefined;
    self.postMessage({ id: data.id, error: 'Impossibile caricare l’indice di ricerca.' });
  }
};
