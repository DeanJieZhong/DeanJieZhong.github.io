import Image from 'next/image'
import Breadcrumbs from '@/components/Breadcrumbs'
import { Paragraphs, ProjectFigure, ProjectText } from '@/components/FjArticleContent'
import KinetixMotionComparison from '@/components/KinetixMotionComparison'
import Link from '@/components/Link'
import ResearchExperienceMetadata from '@/components/ResearchExperienceMetadata'
import { ScholarPopoverGroup } from '@/components/ScholarPopover'
import kinetix from '@/data/kinetixData'
import { researchExperiences, type ResearchEntry, type ResearchPhoto } from '@/data/researchData'
import styles from './TrogenProject.module.css'
import articleStyles from './TrogenArticle.module.css'
import figureStyles from './Cxcl13Article.module.css'

const contentWidth = 'mx-auto max-w-4xl px-4 sm:px-6'

export default function KinetixArticle({
  entry,
  photo,
}: {
  entry: ResearchEntry
  photo: ResearchPhoto
}) {
  const experience = researchExperiences.find((item) => item.id === entry.experience)!

  return (
    <article className={`${styles.page} break-words`} aria-labelledby="project-title">
      <div className="interaction-dark bg-black text-gray-300">
        <div className={`${contentWidth} pt-10 pb-8 sm:pt-14 sm:pb-10`}>
          <Breadcrumbs
            items={[{ label: 'Research', href: '/research' }, { label: 'KINETIX' }]}
            tone="inverse"
          />
          <h1
            id="project-title"
            className={`${styles.title} font-bold tracking-tight text-balance text-white`}
          >
            {entry.name}
          </h1>
          <ScholarPopoverGroup>
            <ResearchExperienceMetadata
              experience={experience}
              collaborators={entry.collaborators}
              className="mt-6 space-y-1 text-sm leading-6 sm:text-base sm:leading-7"
            >
              <p>{entry.participationPeriod}</p>
            </ResearchExperienceMetadata>
          </ScholarPopoverGroup>
        </div>
      </div>

      <div className={`${articleStyles.article} px-4 sm:px-6`}>
        <div className={`${figureStyles.article} grid gap-x-12 gap-y-8 md:grid-cols-2`}>
          <div className={`${articleStyles.reading} ${articleStyles.prose}`}>
            <h2>{kinetix.heading}</h2>
            {kinetix.intro.map((text) => (
              <p key={text}>
                <ProjectText text={text} />
              </p>
            ))}
          </div>
          <figure
            id="kinetix-concept"
            className="mx-auto max-w-md self-center md:col-start-2 md:row-span-2 md:row-start-1"
          >
            <Link
              href={photo.src}
              target="_blank"
              rel="noopener noreferrer"
              className={figureStyles.figureLink}
              aria-label={`Open full-size figure: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 480px) 92vw, 448px"
                className={articleStyles.figureImage}
                unoptimized
                priority
              />
            </Link>
            <figcaption className={articleStyles.caption}>
              <strong>Fig. 1. The KINETIX concept.</strong> {kinetix.caption}
            </figcaption>
          </figure>
          <nav
            id="page-outline"
            className={`${articleStyles.reading} ${figureStyles.outline} w-full`}
            aria-labelledby="project-overview"
          >
            <div className={articleStyles.prose}>
              <h2 id="project-overview">Project overview</h2>
            </div>
            <ul className={figureStyles.outlineTree}>
              {kinetix.sections.map((section) => (
                <li key={section.id}>
                  <Link className={figureStyles.outlineLink} href={`#${section.id}`}>
                    {section.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {kinetix.sections.map((section, index) => (
          <section
            key={section.id}
            aria-labelledby={section.id}
            className="border-t border-gray-200 pt-8 pb-3 sm:pt-10"
          >
            <div className={`${articleStyles.reading} ${articleStyles.prose}`}>
              <h2 id={section.id} className="text-balance">
                {section.question && `${index}. `}
                {section.title}
              </h2>
            </div>
            <Paragraphs paragraphs={section.paragraphs} />
            {section.question && (
              <div className={`${articleStyles.reading} ${articleStyles.prose} mt-5`}>
                <p className="border-primary-500 border-l-2 pl-4 font-medium text-gray-950">
                  <ProjectText text={section.question} />
                </p>
              </div>
            )}
            {section.figure === 'motion' ? (
              <KinetixMotionComparison />
            ) : (
              <ProjectFigure figure={section.figure} />
            )}
          </section>
        ))}

        <nav
          className={`${articleStyles.reading} ${articleStyles.returnNav}`}
          aria-label="Research navigation"
        >
          <Link href="/research">Back to Research</Link>
        </nav>
      </div>
    </article>
  )
}
