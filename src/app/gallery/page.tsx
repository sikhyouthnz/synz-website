import type { Metadata } from 'next'
import InstagramEmbeds from '../components/InstagramEmbeds'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos and moments from Sikh Youth New Zealand, straight from our Instagram.',
}

// Instagram post links to show, newest first. Add a post by adding its URL here.
const posts = ['https://www.instagram.com/p/Dfg39domKt8/']

export default function GalleryPage() {
  return (
    <div className="shell py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="eyebrow">Gallery</p>
        <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-tighter text-balance sm:text-6xl lg:text-7xl">
          Moments from the sangat
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-pretty text-ink-soft">
          A look at what we&apos;ve been up to. For more, follow us on{' '}
          <a
            href="https://www.instagram.com/sikhyouthnz_/"
            target="_blank"
            rel="noreferrer"
            className="link-wipe text-ink"
          >
            Instagram
          </a>
          .
        </p>
      </header>

      <div className="mt-20">
        <InstagramEmbeds posts={posts} />
      </div>
    </div>
  )
}
