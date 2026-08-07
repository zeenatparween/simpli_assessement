import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#263238] text-white">
      <div className="mx-auto grid max-w-[1152px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">

        {/* Left Section */}
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-[2px]">
              <span className="h-3 w-3 rotate-45 bg-[#4CAF4F]" />
              <span className="h-3 w-3 rotate-45 border border-white" />
              <span className="h-3 w-3 rotate-45 bg-[#4CAF4F]" />
            </div>

            <h2 className="text-[32px] font-bold leading-none">
              Nexcent
            </h2>
          </div>

          {/* Copyright */}
          <p className="mt-10 text-sm leading-7 text-[#F5F7FA]">
            Copyright © 2020 Nexcent ltd.
            <br />
            All rights reserved
          </p>

          {/* Social Icons */}
          <div className="mt-8 flex gap-4">
            {["◎", "◉", "♥", "▶"].map((icon, index) => (
              <div
                key={index}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3B464C] text-sm text-white"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-6 text-xl font-semibold">
            Company
          </h3>

          <div className="flex flex-col gap-3 text-sm text-[#F5F7FA]">
            <Link href="#">About us</Link>
            <Link href="#">Blog</Link>
            <Link href="#">Contact us</Link>
            <Link href="#">Pricing</Link>
            <Link href="#">Testimonials</Link>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="mb-6 text-xl font-semibold">
            Support
          </h3>

          <div className="flex flex-col gap-3 text-sm text-[#F5F7FA]">
            <Link href="#">Help center</Link>
            <Link href="#">Terms of service</Link>
            <Link href="#">Legal</Link>
            <Link href="#">Privacy policy</Link>
            <Link href="#">Status</Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-6 text-xl font-semibold">
            Stay up to date
          </h3>

          <div className="flex h-[40px] items-center rounded-lg bg-[#515B60] px-3">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#D9DBE1]"
            />

            <button
              type="button"
              aria-label="Subscribe"
              className="ml-2 text-lg text-white"
            >
              ➤
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}