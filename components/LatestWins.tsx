import Image from 'next/image';
import { latestWins } from '@/data/latest-wins';

export default function LatestWins() {
  if (latestWins.length === 0) return null;

  return (
    <section
      id="latest-wins"
      aria-labelledby="latest-wins-heading"
      className="scroll-mt-24 px-4 sm:px-6 py-14 md:py-20 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center gap-6">
          <h2
            id="latest-wins-heading"
            className="shrink-0 text-xs font-black uppercase tracking-[0.3em]"
            style={{ color: '#CC0000' }}
          >
            Latest Wins
          </h2>
          <div className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </div>

        <div className="flex flex-col gap-6">
          {latestWins.map((win) => (
            <article
              key={win.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black"
              style={{ borderTopWidth: 4, borderTopColor: '#CC0000' }}
            >
              <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
                <figure className="bg-black">
                  <Image
                    src={win.image.src}
                    alt={win.image.alt}
                    width={win.image.width}
                    height={win.image.height}
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="h-auto w-full"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-gray-400">
                    {win.credit}
                  </figcaption>
                </figure>
                <div
                  className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10 lg:py-12"
                  style={{ backgroundColor: '#0d0000' }}
                >
                  <p
                    className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em]"
                    style={{ color: '#CC0000' }}
                  >
                    <span aria-hidden="true">🏆</span>
                    {win.dateLabel}
                  </p>
                  <h3 className="mb-5 text-4xl font-black uppercase leading-[0.9] sm:text-5xl">
                    {win.heading}
                  </h3>
                  <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
                    {win.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
