import Image from "next/image";
import Link from "next/link";
import data from "@/data/landingPage.json";

export default function Pixelgrade() {
  const { pixelgrade } = data;

  return (
    <section
      id="feature"
      className="bg-white py-12 md:py-16"
    >
      <div className="mx-auto grid max-w-[1215px] items-center gap-10 px-6 md:grid-cols-2">

        {/* Illustration */}
        <div className="flex justify-center">
          <Image
            src={pixelgrade.image}
            alt={pixelgrade.imageAlt}
            width={440}
            height={330}
            className="h-auto w-full max-w-[440px] object-contain"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="max-w-[600px] text-3xl font-semibold leading-tight text-[#4D4D4D] md:text-4xl">
            {pixelgrade.title}
          </h2>

          <p className="mt-5 max-w-[650px] text-sm leading-6 text-[#717171]">
            {pixelgrade.description}
          </p>

          <Link
            href={pixelgrade.button.href}
            className="mt-7 inline-block rounded bg-[#4CAF4F] px-8 py-3.5 font-medium text-white transition hover:bg-[#43A046]"
          >
            {pixelgrade.button.label}
          </Link>
        </div>

      </div>
    </section>
  );
}