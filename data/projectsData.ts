import trogenData from './trogenData'

interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'TroGen',
    description: trogenData.summary,
    imgSrc: trogenData.photo.src,
    href: trogenData.wiki,
  },
]

export default projectsData
