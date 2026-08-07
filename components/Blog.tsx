import Image from "next/image";
import Link from "next/link";
import data from "@/data/landingPage.json";

export default function Blog() {
  const { blog } = data;

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-[1215px] px-6">

        {/* Heading */}
        <div className="mx-auto max-w-[700px] text-center">
          <h2 className="text-3xl font-semibold text-[#4D4D4D] md:text-4xl">
            {blog.title}
          </h2>

          <p className="mt-3 leading-6 text-[#717171]">
            {blog.description}
          </p>
        </div>

        {/* Blog Cards */}
        <div className="mt-8 grid gap-10 md:grid-cols-3">

          {blog.cards.map((card, index) => (
            <article key={index} className="flex flex-col items-center">

              {/* IMAGE ONLY */}
              <Image
                src={card.image}
                alt={card.imageAlt}
                width={368}
                height={286}
                className="h-[286px] w-full rounded-lg object-cover"
              />

              {/* TEXT CARD - ONLY ONE */}
              <div
                className="
                  relative
                  z-10
                  -mt-24
                  w-[88%]
                  rounded-lg
                  bg-[#F5F7FA]
                  px-5
                  py-6
                  text-center
                  shadow-lg
                "
              >
                
                <h3 className="text-xl font-semibold leading-7 text-[#717171]">
                  {card.title}
                </h3>
                 
                <Link
                  href={card.link.href}
                  className="mt-5 inline-flex items-center gap-4 text-xl font-semibold text-[#4CAF4F]"
                >
                  {card.link.label}
                  <span>→</span>
                </Link>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}