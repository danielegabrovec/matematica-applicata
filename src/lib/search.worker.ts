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
    const hits = search.search(data.query, {
      filter: (entry) => (!data.area || entry.area === data.area) && (!data.type || entry.type === data.type),
    }).slice(0, 35);
    self.postMessage({ id: data.id, hits });
  } catch {
    index = undefined;
    self.postMessage({ id: data.id, error: 'Impossibile caricare l’indice di ricerca.' });
  }
};
