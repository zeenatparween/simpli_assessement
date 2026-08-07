import Link from "next/link";
import data from "@/data/landingPage.json";

export default function Navbar() {
  const { navbar } = data;

  return (
    <header className="w-full bg-[#F5F7FA]">
      <div className="mx-auto flex max-w-[1215px] items-center justify-between px-6 py-5">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex gap-[2px]">
            <span className="h-3 w-3 rotate-45 bg-[#4CAF4F]" />
            <span className="h-3 w-3 rotate-45 bg-[#4CAF4F]" />
          </div>

          <span className="text-[28px] font-bold text-[#263238]">
            {navbar.logoText}
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 lg:flex">
          {navbar.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[16px] text-[#18191F] transition-colors hover:text-[#4CAF4F]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Login / Signup */}
        <div className="flex items-center gap-5">
          <Link
            href={navbar.login.href}
            className="hidden text-[14px] font-medium text-[#4CAF4F] sm:block"
          >
            {navbar.login.label}
          </Link>

          <Link
            href={navbar.signup.href}
            className="rounded-md bg-[#4CAF4F] px-5 py-2.5 text-[14px] font-medium text-white"
          >
            {navbar.signup.label}
          </Link>
        </div>

      </div>
    </header>
  );
}