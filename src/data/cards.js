// Card order = order of the ring in the reference video.
// TODO(reference): the Neural core card domain/title were not readable in the video.
export const CARDS = [
  { id: 'live', theme: 'live', tag: 'Live session' },
  { id: 'neural', theme: 'chrome', tag: 'Neural core', domain: '' },
  {
    id: 'assistant', theme: 'purple', tag: 'Assistant', domain: 'atlas.finance',
    title: 'The ultimate engine for lending',
    text: 'Ask once. It gathers the file, the risk model and the paperwork.',
  },
  {
    id: 'templates', theme: 'green', tag: 'Templates', domain: 'synapse.studio',
    title: 'Browse our templates',
    text: 'Sixty starting points, each one already wired to your data.',
  },
  {
    id: 'wearable', theme: 'wear', tag: 'Wearable', domain: 'halo.device',
    title: 'One model, every surface',
    text: 'Wrist, desk, room. The same context follows you across all three.',
  },
  {
    // TODO(reference): domain looked like "synapse.vision" but was blurry
    id: 'vision', theme: 'blue', tag: 'Vision', domain: 'synapse.vision',
    title: 'See what the model sees',
    text: 'Frame-level explanations for every inference it makes.',
  },
  {
    id: 'ops', theme: 'teal', tag: 'Ops', domain: 'synapse.ops',
    title: 'Ship it on a Tuesday',
    text: 'Rollouts, evals and rollbacks from one panel.',
  },
]