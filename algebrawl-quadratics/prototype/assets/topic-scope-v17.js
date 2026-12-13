const params = new URLSearchParams(location.search);
const requestedTopic = (params.get('topic') || 'quadratics').toLowerCase();

export const topic = params.has('topic')
  ? /^[a-z0-9][a-z0-9-]{0,63}$/.test(requestedTopic) ? requestedTopic : 'quadratics'
  : null;
export const difficulty = ['hard', 'extension'].includes(params.get('difficulty'))
  ? 'extension'
  : 'general';

// Legacy saves carry no topic or difficulty, so only the default game keeps
// using that key. Custom topics start with their own independent save.
export const saveKey = topic
  ? `algebrawl_save_data:beta:${topic}:${difficulty}`
  : 'algebrawl_save_data';
