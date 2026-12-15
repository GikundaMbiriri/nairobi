import Image from "next/image";

export function ApplicationIntro() {
  return (
    <section className="bg-[#F1F2F0] text-black">
      <div className="mx-auto max-w-[32rem] px-6 py-20 text-center sm:max-w-[34rem] sm:px-8 sm:py-24 md:py-28">
        <p className="font-slab text-[14px] font-medium leading-[1.75] text-black/85 sm:text-[15px] sm:leading-[1.8]">
          With more than 10 million visitors making their way to Nairobi each
          year, the momentum is real.
        </p>
        <p className="font-slab mt-6 text-[14px] font-medium leading-[1.75] text-black/85 sm:mt-7 sm:text-[15px] sm:leading-[1.8]">
          As a Visit Nairobi partner, your business is connected to the city&apos;s
          official tourism network. Whether your customers are leisure travelers,
          meeting planners, or convention groups, your partnership puts you in
          front of the people who are actively choosing Nairobi.
        </p>
        <p className="font-slab mt-6 text-[14px] font-medium leading-[1.75] text-black/85 sm:mt-7 sm:text-[15px] sm:leading-[1.8]">
          Visibility, referrals, promotion, and a community of 1000s of
          businesses all moving together.
        </p>
        <p className="font-display mt-10 text-[clamp(1.2rem,2.5vw,1.5rem)] leading-[1.15] tracking-[0.02em] text-black sm:mt-12">
          We are your advocate. Ready to move with&nbsp;us?
        </p>
      </div>

      <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#1a2438] sm:aspect-[2.35/1]">
        <Image
          src="/photos/The-Yard-at-Corktown-27.jpeg"
          alt="Friends playing outdoor games at a lively urban hangout"
          fill
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
