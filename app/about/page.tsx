
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-[#090909] text-white">

      {/* Hero Section */}
      <section className="bg-[#101010] px-[8%] py-[90px] text-center">
        <p className="mb-4 text-[13px] font-semibold tracking-[2px] text-[#d4ad50]">
          WHO WE ARE
        </p>

        <h1 className="mb-5 text-5xl font-extrabold max-md:text-4xl">
          About <span className="text-[#d4ad50]">DREAM AUTO MK</span>
        </h1>

        <p className="text-[15px] text-[#a5a5a5]">
          Your trusted destination for quality cars and unforgettable journeys.
        </p>
      </section>

      {/* About Content */}
      <section className="grid grid-cols-2 items-center gap-[60px] px-[8%] py-[90px] max-md:grid-cols-1 max-md:gap-10 max-md:py-[60px]">

        <div className="h-[400px] overflow-hidden max-md:h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
            alt="Luxury car"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="mb-4 text-[13px] font-semibold tracking-[2px] text-[#d4ad50]">
            ABOUT OUR DEALERSHIP
          </p>

          <h2 className="mb-6 text-4xl font-bold max-md:text-3xl">
            Driving Your Dreams Forward
          </h2>

          <p className="mb-5 text-[15px] leading-[1.9] text-[#a5a5a5]">
            Welcome to DREAM AUTO MK, your destination for finding the
            perfect vehicle. We are passionate about cars and dedicated
            to helping every customer find a vehicle that matches their
            needs and lifestyle.
          </p>

          <p className="mb-8 text-[15px] leading-[1.9] text-[#a5a5a5]">
            Our goal is to make buying a car simple, comfortable and
            enjoyable. We focus on quality vehicles, competitive prices
            and excellent customer service.
          </p>

          <Link
            href="/cars"
            className="inline-block bg-[#d4ad50] px-7 py-3 text-[13px] font-bold text-black transition-colors hover:bg-white"
          >
            Explore Our Cars
          </Link>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="bg-[#101010] px-[8%] py-[85px] text-center">
        <h2 className="mb-12 text-4xl font-extrabold max-md:text-3xl">
          Why Choose <span className="text-[#d4ad50]">DREAM AUTO MK?</span>
        </h2>

        <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">

          <div className="border border-[#292929] bg-[#171717] px-6 py-9 transition-colors hover:border-[#d4ad50]">
            <div className="mb-5 text-3xl text-[#d4ad50]">★</div>
            <h3 className="mb-3 text-xl font-bold">Quality Cars</h3>
            <p className="text-sm leading-7 text-[#a5a5a5]">
              Carefully selected vehicles for our customers.
            </p>
          </div>

          <div className="border border-[#292929] bg-[#171717] px-6 py-9 transition-colors hover:border-[#d4ad50]">
            <div className="mb-5 text-3xl text-[#d4ad50]">€</div>
            <h3 className="mb-3 text-xl font-bold">Best Prices</h3>
            <p className="text-sm leading-7 text-[#a5a5a5]">
              Competitive prices and great value for your money.
            </p>
          </div>

          <div className="border border-[#292929] bg-[#171717] px-6 py-9 transition-colors hover:border-[#d4ad50]">
            <div className="mb-5 text-3xl text-[#d4ad50]">✓</div>
            <h3 className="mb-3 text-xl font-bold">Trusted Service</h3>
            <p className="text-sm leading-7 text-[#a5a5a5]">
              Friendly support throughout your car buying journey.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
