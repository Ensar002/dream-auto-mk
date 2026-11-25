
import Link from "next/link";

const cars = [
  {
    name: "Mercedes-AMG GT",
    type: "Luxury Sports Coupe",
    price: "€85,000",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900",
  },
  {
    name: "BMW M5",
    type: "High-Performance Sedan",
    price: "€72,000",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
  },
  {
    name: "Audi R8 V10",
    type: "V10 Supercar",
    price: "€95,000",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900",
  },
];

export default function Home() {
  return (
    <main className="bg-[#090909] text-white">

      {/* Navigation */}
      <nav className="flex h-[85px] items-center justify-between border-b border-[#252525] bg-[#101010] px-[8%] max-md:h-auto max-md:flex-wrap max-md:gap-5 max-md:py-6">
        <Link href="/" className="text-[22px] font-extrabold tracking-[1px]">
          DREAM <span className="text-[#d4ad50]">AUTO MK</span>
        </Link>

        <div className="flex flex-wrap gap-8 max-md:gap-4">
          <Link href="/" className="text-[13px] transition-colors hover:text-[#d4ad50]">Home</Link>
          <Link href="/cars" className="text-[13px] transition-colors hover:text-[#d4ad50]">Our Cars</Link>
          <Link href="/about" className="text-[13px] transition-colors hover:text-[#d4ad50]">About Us</Link>
          <Link href="/contact" className="text-[13px] transition-colors hover:text-[#d4ad50]">Contact</Link>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative flex min-h-[620px] items-center overflow-hidden bg-cover bg-center px-[10%] py-[100px] max-md:min-h-[570px] max-md:px-[7%]"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(0,0,0,0.95), rgba(0,0,0,0.55), rgba(0,0,0,0.2)),
            url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=85')
          `,
        }}
      >
        <div className="relative z-10 max-w-[650px]">
          <p className="mb-6 text-[13px] font-semibold tracking-[2px] text-[#d4ad50]">
            WELCOME TO DREAM AUTO MK
          </p>

          <h1 className="mb-6 text-[clamp(48px,6vw,78px)] font-extrabold leading-[1.05] max-md:text-5xl">
            DRIVE YOUR
            <br />
            <span className="text-[#d4ad50]">DREAM.</span>
          </h1>

          <p className="mb-9 max-w-[480px] text-[15px] leading-[1.9] text-[#cccccc]">
            Discover exceptional cars. Experience premium quality.
            Find the perfect vehicle for your next journey.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/cars"
              className="bg-[#d4ad50] px-7 py-4 text-[13px] font-bold text-black transition-colors hover:bg-white"
            >
              Explore Our Cars
            </Link>

            <Link
              href="/about"
              className="border border-white px-7 py-4 text-[13px] font-bold text-white transition-colors hover:border-[#d4ad50] hover:text-[#d4ad50]"
            >
              Discover More
            </Link>
          </div>
        </div>

        <div className="absolute bottom-7 left-[10%] right-[10%] flex justify-between gap-4 text-[10px] font-semibold tracking-[1.5px] text-[#cccccc] max-md:hidden">
          <span>QUALITY CARS. UNFORGETTABLE JOURNEYS.</span>
          <span>EST. DREAM AUTO MK</span>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="px-[8%] py-[85px] max-md:px-[6%] max-md:py-[60px]">
        <p className="mb-3 text-[13px] font-semibold tracking-[2px] text-[#d4ad50]">
          OUR SELECTION
        </p>

        <h2 className="mb-10 text-4xl font-extrabold max-md:text-3xl">
          Featured <span className="text-[#d4ad50]">Vehicles</span>
        </h2>

        <div className="grid grid-cols-3 gap-7 max-lg:grid-cols-2 max-md:grid-cols-1">
          {cars.map((car) => (
            <article
              className="group overflow-hidden border border-[#292929] bg-[#171717] transition-all duration-300 hover:-translate-y-2 hover:border-[#d4ad50]"
              key={car.name}
            >
              <div className="h-[230px] overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="mb-2 text-xs text-[#a5a5a5]">{car.type}</p>
                <h3 className="mb-4 text-xl font-bold">{car.name}</h3>
                <strong className="text-xl text-[#d4ad50]">{car.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#292929] bg-[#101010] px-[8%] py-8 text-center">
        <p className="text-[11px] tracking-wide text-[#777777]">
          © 2026 DREAM AUTO MK. ALL RIGHTS RESERVED.
        </p>
      </footer>

    </main>
  );
}
