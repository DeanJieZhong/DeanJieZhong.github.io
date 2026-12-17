import type { ReactNode } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { AboutPhoto } from '@/data/aboutData'
import Image from '@/components/Image'
import Link from '@/components/Link'
import Breadcrumbs from '@/components/Breadcrumbs'
import styles from './AuthorLayout.module.css'

interface Props {
  children: ReactNode
  introduction: ReactNode
  portrait: Pick<AboutPhoto, 'src' | 'width' | 'height'>
  name: string
}

export default function AuthorLayout({ children, introduction, portrait, name }: Props) {
  const [displayName, nativeName] = name.replace(/\)$/, '').split(' (')

  return (
    <article className={styles.page}>
      <div className={styles.hero}>
        <header className={styles.header}>
          <Breadcrumbs items={[{ label: 'About' }]} tone="inverse" />
          <h1>
            About {displayName}
            {nativeName && <span lang="zh">{nativeName}</span>}
          </h1>
        </header>
        <Image
          {...portrait}
          alt={`Portrait of ${name}`}
          sizes="(min-width: 1280px) 288px, (min-width: 768px) 216px, 34vw"
          className={styles.portrait}
          priority
        />
        <div id="about-me" className={styles.intro}>
          <div className={styles.body}>{introduction}</div>
          <nav className={styles.links} aria-label="Profile links">
            <Link href="/research/">
              Research <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/materials/cv/">
              CV <ArrowUpRight aria-hidden="true" />
            </Link>
            <a href="#contact">
              Get in touch <ArrowDown aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
      {children}
    </article>
  )
}
