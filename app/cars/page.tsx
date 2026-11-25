
import Link from "next/link";

const cars = [
  {
    name: "Range Rover",
    type: "Luxury SUV",
    price: "€85,000",
    image:
      "https://ymimg1.b8cdn.com/resized/car_model/9404/pictures/13945254/webp_listing_main_ext-3231303031.webp",
  },
  {
    name: "BMW M5",
    type: "Performance Sedan",
    price: "€72,000",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
  },
  {
    name: "Audi R8 V10",
    type: "Supercar",
    price: "€95,000",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900",
  },
  {
    name: "Porsche 911 Carrera",
    type: "Sports Coupe",
    price: "€89,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
  },
  {
    name: "Mercedes-AMG G63",
    type: "Luxury SUV",
    price: "€115,000",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mercedes-AMG_G_63_W463_Black_(5).jpg",
  },
  {
    name: "BMW X6 M",
    type: "Performance SUV",
    price: "€78,000",
    image:
      "https://wallpapers.com/images/file/glossy-black-bmw-x6-m-7twq4m3er5irsxrf.jpg",
  },
];

export default function CarsPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">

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

      {/* Cars Collection */}
      <section className="px-[8%] py-[85px] max-md:px-[6%] max-md:py-[60px]">

        <div className="mb-12">
          <p className="mb-3 text-[13px] font-semibold tracking-[2px] text-[#d4ad50]">
            DREAM AUTO MK
          </p>

          <h2 className="mb-4 text-4xl font-extrabold max-md:text-3xl">
            Our <span className="text-[#d4ad50]">Collection</span>
          </h2>

          <p className="text-sm text-[#a5a5a5]">
            Explore our selection of premium vehicles.
          </p>
        </div>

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
                <p className="mb-2 text-xs font-semibold tracking-wide text-[#d4ad50]">
                  {car.type}
                </p>

                <h3 className="mb-4 text-xl font-bold">
                  {car.name}
                </h3>

                <div className="flex items-center justify-between">
                  <strong className="text-xl text-[#d4ad50]">
                    {car.price}
                  </strong>

                  <Link
                    href="/contact"
                    className="text-sm font-semibold transition-colors hover:text-[#d4ad50]"
                  >
                    Contact →
                  </Link>
                </div>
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
