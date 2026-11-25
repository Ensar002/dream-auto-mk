
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="relative z-10 flex h-[85px] items-center justify-between border-b border-[#252525] bg-[#101010] px-[8%] max-md:h-auto max-md:flex-wrap max-md:gap-5 max-md:px-[5%] max-md:py-[22px]">

      {/* LOGO */}
      <Link
        href="/"
        className="text-[22px] font-extrabold tracking-[1px] text-white"
      >
        DREAM <span className="text-[#d4ad50]">AUTO MK</span>
      </Link>

      {/* NAVIGATION LINKS */}
      <div className="flex items-center gap-8 max-md:order-3 max-md:w-full max-md:flex-wrap max-md:justify-center max-md:gap-4">
        <Link href="/" className="text-[13px] text-white transition-colors duration-300 hover:text-[#d4ad50]">
          Home
        </Link>

        <Link href="/cars" className="text-[13px] text-white transition-colors duration-300 hover:text-[#d4ad50]">
          Our Cars
        </Link>

        <Link href="/about" className="text-[13px] text-white transition-colors duration-300 hover:text-[#d4ad50]">
          About Us
        </Link>

        <Link href="/contact" className="text-[13px] text-white transition-colors duration-300 hover:text-[#d4ad50]">
          Contact
        </Link>
      </div>

    </nav>
  );
}
