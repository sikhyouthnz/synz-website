'use client'

import Script from 'next/script'
import { useEffect } from 'react'

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } }
  }
}

/**
 * Renders Instagram post embeds. Instagram's embed.js swaps each blockquote
 * for an iframe; it only scans the page when it first loads, so on client-side
 * navigation (script already loaded) we ask it to process again.
 */
export default function InstagramEmbeds({ posts }: { posts: string[] }) {
  useEffect(() => {
    window.instgrm?.Embeds.process()
  }, [posts])

  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((url) => (
          // Wrapper keeps React's node stable while embed.js replaces the blockquote.
          <div key={url} className="flex justify-center">
            <blockquote
              className="instagram-media"
              data-instgrm-captioned
              data-instgrm-permalink={url}
              data-instgrm-version="14"
              style={{
                background: '#FFF',
                border: 0,
                borderRadius: 3,
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: 1,
                maxWidth: 540,
                minWidth: 326,
                padding: 0,
                width: 'calc(100% - 2px)',
              }}
            >
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="block p-6 text-center text-sm text-ink-soft"
              >
                View this post on Instagram
              </a>
            </blockquote>
          </div>
        ))}
      </div>
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onLoad={() => window.instgrm?.Embeds.process()}
      />
    </>
  )
}
