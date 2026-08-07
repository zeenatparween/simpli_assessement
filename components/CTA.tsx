import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-[#F5F7FA] py-12 md:py-16">
      <div className="mx-auto max-w-[900px] px-6 text-center">

        <h2 className="text-[36px] font-semibold leading-tight text-[#263238] md:text-[56px]">
          Pellentesque suscipit <br />
          fringilla libero eu.
        </h2>

        <Link
          href="#"
          className="mt-8 inline-block rounded bg-[#4CAF4F] px-8 py-4 text-base font-medium text-white"
        >
          Get a Demo &nbsp; →
        </Link>

      </div>
    </section>
  );
}