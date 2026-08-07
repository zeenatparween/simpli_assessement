import Image from "next/image";
import Link from "next/link";
import data from "@/data/landingPage.json";

export default function Testimonial() {
  const { testimonial } = data;

  return (
    <section
      id="testimonial"
      className="bg-[#F5F7FA] py-12 md:py-16"
    >
      <div className="mx-auto grid max-w-[1215px] items-center gap-10 px-6 md:grid-cols-[330px_1fr]">

        {/* Customer image */}
        <div className="flex justify-center">
          <Image
            src={testimonial.image}
            alt={testimonial.imageAlt}
            width={326}
            height={326}
            className="h-auto w-full max-w-[326px] rounded-lg object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-sm leading-6 text-[#717171]">
            {testimonial.text}
          </p>

          <h3 className="mt-4 text-xl font-semibold text-[#4CAF4F]">
            {testimonial.name}
          </h3>

          <p className="mt-2 text-[#89939E]">
            {testimonial.organization}
          </p>

          {/* Logos */}
          <div className="mt-7 flex flex-wrap items-center gap-7">
            {testimonial.logos.map((logo, index) => (
              <Image
                key={index}
                src={logo.src}
                alt={logo.alt}
                width={45}
                height={45}
                className="h-auto max-h-10 w-auto object-contain"
              />
            ))}

            <Link
              href={testimonial.link.href}
              className="ml-2 font-semibold text-[#4CAF4F]"
            >
              {testimonial.link.label} &nbsp; →
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}