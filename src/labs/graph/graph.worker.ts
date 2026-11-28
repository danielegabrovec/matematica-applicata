import { sampleGraph } from './engine';
self.onmessage = ({ data }) => {
  try { self.postMessage({ id: data.id, result: sampleGraph(data.project) }); }
  catch (error) { self.postMessage({ id: data.id, error: (error as Error).message }); }
};
