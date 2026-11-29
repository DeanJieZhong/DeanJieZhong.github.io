interface SpotlightSection {
  id: string
  title: string
  body?: string
  placeholder: string
}

// Replace the placeholders with confirmed article content as it becomes available.
const spotlightData = {
  sections: [
    {
      id: 'article-overview',
      title: 'Article overview',
      placeholder: 'A summary of the commentary will be added here.',
    },
    {
      id: 'key-perspectives',
      title: 'Key perspectives',
      placeholder: 'The central arguments and screening-design considerations will be added here.',
    },
    {
      id: 'my-contribution',
      title: 'My contribution',
      body: 'I proposed the conceptual framework, wrote the full manuscript, and carried out every round of revision. I also designed and prepared the figure and checked the publication proofs. My senior colleague and academic mentors provided guidance throughout the process.',
      placeholder: 'Details of my contribution as first author will be added here.',
    },
  ] as SpotlightSection[],
  publication: {
    id: 'publication',
    title: 'Publication',
    doi: '10.1016/j.trecan.2026.10.004',
    pdf: '/static/files/trends-in-cancer.pdf',
  },
}

export default spotlightData
