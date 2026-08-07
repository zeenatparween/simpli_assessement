import Image from "next/image";
import Link from "next/link";
import data from "@/data/landingPage.json";

export default function Hero() {
  const { hero } = data;

  return (
    <section
      id="home"
      className="w-full bg-[#F5F7FA]"
    >
      <div className="mx-auto grid min-h-[600px] max-w-[1215px] grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <h1 className="text-[42px] font-semibold leading-[1.15] text-[#4D4D4D] sm:text-[52px] lg:text-[64px]">
            {hero.title}

            <span className="mt-1 block text-[#4CAF4F]">
              {hero.highlight}
            </span>
          </h1>

          <p className="mt-6 text-[16px] text-[#717171]">
            {hero.description}
          </p>

          <Link
            href={hero.button.href}
            className="mt-8 inline-block rounded bg-[#4CAF4F] px-8 py-4 text-[16px] font-medium text-white transition hover:bg-[#43A046]"
          >
            {hero.button.label}
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex items-center justify-center">
         <Image
  src={hero.image}
  alt={hero.title}
  width={450}
  height={450}
  priority
  style={{
    width: "450px",
    height: "auto",
    maxWidth: "100%"
  }}
/>
        </div>

      </div>

      {/* Slider dots */}
      <div className="flex justify-center gap-2 pb-5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#4CAF4F]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4CAF4F]/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4CAF4F]/30" />
      </div>
    </section>
  );
}