import data from "@/data/landingPage.json";
import Image from "next/image";
export default function Clients() {
  const { clients, community } = data;

  return (
    <section className="bg-white py-10 md:py-14">

      {/* Clients */}
      <div className="mx-auto max-w-[1215px] px-6 text-center">
        <h2 className="text-3xl font-semibold text-[#4D4D4D]">
          {clients.title}
        </h2>

        <p className="mt-2 text-[#717171]">
          {clients.description}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
         {clients.logos.map((logo, index) => (
  <div
    key={index}
    className="flex h-12 w-20 items-center justify-center"
  >
    <Image
      src={logo.src}
      alt={logo.alt}
      width={48}
      height={48}
      className="h-auto max-h-10 w-auto max-w-full object-contain"
    />
  </div>
))}
        </div>
      </div>

      {/* Community */}
      <div
        id="service"
        className="mx-auto mt-16 max-w-[1215px] px-6 text-center"
      >
        <h2 className="mx-auto max-w-[550px] text-3xl font-semibold leading-tight text-[#4D4D4D]">
          {community.title}
        </h2>

        <p className="mt-3 text-[#717171]">
          {community.description}
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {community.cards.map((card, index) => (
            <article
              key={index}
              className="rounded-lg px-8 py-7 shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8F5E9] text-3xl">
                {card.icon}
              </div>

              <h3 className="text-2xl font-bold leading-tight text-[#4D4D4D]">
                {card.title}
              </h3>

              <p className="mt-3 text-sm leading-5 text-[#717171]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}