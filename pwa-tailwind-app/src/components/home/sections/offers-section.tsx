import { offers } from "../home-data";

export function OffersSection() {
  return (
    <section className="px-4">
      <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto">
        {offers.map((offer) => (
          <article
            key={offer.title}
            className={`relative h-36 min-w-[86%] snap-start overflow-hidden rounded-[1.8rem] p-4 ${offer.background}`}
          >
            <div className="relative z-10 w-[56%]">
              <span className="rounded-full bg-white/20 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                {offer.tag}
              </span>
              <h2 className="mt-1 text-4xl font-bold leading-none text-white">{offer.title}</h2>
              <p className="mt-1 text-base leading-tight text-white/90">{offer.description}</p>
              <button
                type="button"
                className={`mt-3 rounded-full px-4 py-1.5 text-sm font-bold ${offer.ctaClass}`}
              >
                {offer.cta}
              </button>
            </div>

            <div
              className="absolute bottom-0 right-[-3%] top-0 w-[52%] bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url('${offer.image}')` }}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
