import { allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import AuthorLayout from '@/layouts/AuthorLayout'
import Image from '@/components/Image'
import Link from '@/components/Link'
import aboutData, { type AboutTopic } from '@/data/aboutData'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import styles from '@/layouts/AuthorLayout.module.css'

export const metadata = genPageMetadata({ title: 'About Dean Jie Zhong' })

function Interest({ id, title, paragraphs, photos }: AboutTopic) {
  return (
    <section id={id} className={styles.topic}>
      <div>
        <h3>{title}</h3>
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      {photos?.map(({ caption, credit, sourceUrl, ...photo }) => (
        <figure key={photo.src}>
          <Image
            {...photo}
            alt={photo.alt}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 288px, 90vw"
          />
          {(caption || credit) && (
            <figcaption>
              {caption}
              {credit && sourceUrl ? <Link href={sourceUrl}>{credit}</Link> : credit}
            </figcaption>
          )}
        </figure>
      ))}
    </section>
  )
}

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'default')!
  const { portrait, outside } = aboutData

  return (
    <AuthorLayout
      name={author.name}
      portrait={portrait}
      introduction={<MDXLayoutRenderer code={author.body.code} />}
    >
      <section id="outside-the-lab" className={styles.section}>
        <h2>Outside the lab</h2>
        {outside.map((topic) => (
          <Interest key={topic.id} {...topic} />
        ))}
      </section>
      <section id="contact" className={styles.section}>
        <h2>Get in touch</h2>
        <address className={styles.contact}>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${siteMetadata.email}`}>{siteMetadata.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${siteMetadata.phone.replace(/\s/g, '')}`}>{siteMetadata.phone}</a>
              </dd>
            </div>
            <div>
              <dt>WeChat</dt>
              <dd className="select-all">{siteMetadata.wechat}</dd>
            </div>
            {author.github && (
              <div>
                <dt>GitHub</dt>
                <dd>
                  <Link href={author.github}>
                    {author.github.replace('https://github.com/', '')}
                  </Link>
                </dd>
              </div>
            )}
            {siteMetadata.instagram && (
              <div>
                <dt>Instagram</dt>
                <dd>
                  <Link href={siteMetadata.instagram}>
                    @{new URL(siteMetadata.instagram).pathname.split('/')[1]}
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </address>
      </section>
    </AuthorLayout>
  )
}
