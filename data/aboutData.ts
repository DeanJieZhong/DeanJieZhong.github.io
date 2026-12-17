export interface AboutPhoto {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  credit?: string
  sourceUrl?: string
}

export interface AboutTopic {
  id: string
  title: string
  paragraphs: string[]
  photos?: AboutPhoto[]
}

// The introduction lives in data/authors/default.mdx. Add stories and photos
// to the corresponding topics as they become available, in reading order.
const aboutData = {
  portrait: {
    // Original photo extracted from draft.key, slide 10 (IMG_8303.HEIC).
    src: '/static/images/about/portrait-8303.webp',
    width: 960,
    height: 1280,
  },
  outside: [
    {
      id: 'sports',
      title: 'Sports',
      paragraphs: [
        'I started learning martial arts as a kid and even went to Shaolin Temple (yes, the legendary one on Mount Song) for further training.',
        'These days, I enjoy road cycling and basketball, and I also do strength training and calisthenics.',
      ],
    },
    {
      id: 'music',
      title: 'Music',
      paragraphs: ['I play the dizi (竹笛) and the xiao (箫).'],
    },
    {
      id: 'languages',
      title: 'Languages',
      paragraphs: ['I speak Mandarin, Hakka and English, and a little Spanish.'],
    },
  ] satisfies AboutTopic[],
}

export default aboutData
