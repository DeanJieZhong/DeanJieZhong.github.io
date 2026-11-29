import Image from 'next/image'
import Link from '@/components/Link'
import Breadcrumbs from '@/components/Breadcrumbs'
import PdfPreview from '@/components/PdfPreview'
import ResearchExperienceMetadata from '@/components/ResearchExperienceMetadata'
import { ScholarPopoverGroup } from '@/components/ScholarPopover'
import { researchExperiences } from '@/data/researchData'
import type { ResearchEntry } from '@/data/researchData'
import spotlight from '@/data/spotlightData'
import articleStyles from './TrogenArticle.module.css'
import projectStyles from './TrogenProject.module.css'
import styles from './SpotlightProject.module.css'

const contentWidth = 'mx-auto max-w-4xl px-4 sm:px-6'

export default function SpotlightProject({ entry }: { entry: ResearchEntry }) {
  const experience = researchExperiences.find((item) => item.id === entry.experience)!
  const title = entry.researchTitle?.trim() || entry.name
  const outline = [...spotlight.sections, spotlight.publication]

  return (
    <article className={`${projectStyles.page} break-words`} aria-labelledby="spotlight-title">
      <div className="interaction-dark bg-black text-gray-300">
        <div className={styles.hero}>
          {entry.photo && (
            <>
              <Image
                src={entry.photo.src}
                alt={entry.photo.alt}
                fill
                sizes="100vw"
                priority
                className={styles.cover}
              />
              <div
                aria-hidden="true"
                className={`${projectStyles.gradient} ${styles.overlay} pointer-events-none absolute inset-0`}
              />
            </>
          )}
          <div className={`${contentWidth} ${styles.heroContent}`}>
            <p className="mb-5 text-sm leading-6 sm:text-base">
              <i>{entry.journal}</i> · {entry.articleType}
            </p>
            <h1
              id="spotlight-title"
              className={`${projectStyles.title} font-bold tracking-tight text-white`}
            >
              {title}
            </h1>
          </div>
        </div>

        <div className={contentWidth}>
          <Breadcrumbs
            items={[{ label: 'Research', href: '/research' }, { label: title }]}
            placement="after-cover"
            tone="inverse"
          />
        </div>
        <section
          aria-label="About this commentary"
          className={`${contentWidth} pt-6 pb-12 sm:pt-8 sm:pb-16`}
        >
          <p className="text-base leading-8 sm:text-lg">{entry.summary}</p>
          <ScholarPopoverGroup>
            <ResearchExperienceMetadata
              experience={experience}
              role={entry.role}
              className="mt-7 space-y-2 text-sm leading-6 sm:text-base sm:leading-7"
            >
              {entry.status && <p>Status: {entry.status}</p>}
              <p>
                DOI:{' '}
                <Link
                  href={`https://doi.org/${spotlight.publication.doi}`}
                  className="underline decoration-gray-400 underline-offset-4"
                >
                  {spotlight.publication.doi}
                </Link>
              </p>
              {entry.participationPeriod && <p>{entry.participationPeriod}</p>}
            </ResearchExperienceMetadata>
          </ScholarPopoverGroup>
        </section>
      </div>

      <div className="bg-white">
        <div className={`${articleStyles.article} px-4 sm:px-6`}>
          <nav
            className={`${articleStyles.reading} ${articleStyles.sectionNav}`}
            aria-label="On this page"
          >
            {outline.map((section) => (
              <Link key={section.id} href={`#${section.id}`}>
                {section.title}
              </Link>
            ))}
          </nav>

          {spotlight.sections.map((section) => (
            <section
              key={section.id}
              className={`${articleStyles.reading} ${articleStyles.section} ${articleStyles.prose}`}
              aria-labelledby={section.id}
            >
              <h2 id={section.id}>{section.title}</h2>
              <p className={section.body ? undefined : 'text-gray-500'}>
                {section.body || section.placeholder}
              </p>
            </section>
          ))}

          <section className={articleStyles.section} aria-labelledby={spotlight.publication.id}>
            <div className={`${articleStyles.reading} ${articleStyles.prose}`}>
              <h2 id={spotlight.publication.id}>{spotlight.publication.title}</h2>
              <p>
                {title}. <i>{entry.journal}</i>. {entry.status}.
              </p>
            </div>
            <PdfPreview src={spotlight.publication.pdf} title={`${title} — article PDF preview`} />
          </section>

          <nav
            className={`${articleStyles.reading} ${articleStyles.returnNav}`}
            aria-label="Research navigation"
          >
            <Link href="/research">Back to Research</Link>
          </nav>
        </div>
      </div>
    </article>
  )
}
