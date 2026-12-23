export interface Instrument {
  name: string
  description: string
  status: string
  /** Only an instrument with a page of its own becomes a link. */
  url?: string
}

export const oryonAudio = {
  name: 'Oryon Audio',
  url: 'https://oryonaudio.com',
  description:
    'A suite of software instruments for the Mac. Each runs standalone and as a VST3, Audio Unit and CLAP plugin, and an AI agent can play it over MCP.',
}

// Status and links follow oryonaudio.com: when an instrument gets a page
// there, give it a `url` here.
export const instruments: Instrument[] = [
  {
    name: 'SONORA',
    description:
      'An analog-style polyphonic synth, with everything on one screen.',
    status: 'Private beta',
    url: 'https://oryonaudio.com/sonora/',
  },
  {
    name: 'DRUMORA',
    description:
      'A drum groovebox. Every kick, snare and hat is synthesized, and played from a step sequencer.',
    status: 'Coming soon',
  },
  {
    name: 'MEMORA',
    description: 'A sampler for chops, loops, vocals and field recordings.',
    status: 'Coming soon',
  },
]
