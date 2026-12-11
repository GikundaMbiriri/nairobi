import Image from "next/image";

export function ApplicationIntro() {
  return (
    <section className="bg-[#F1F2F0] text-black">
      <div className="mx-auto max-w-[36rem] px-[max(1rem,8vw)] py-16 text-center sm:py-20 md:py-24">
        <p className="text-[15px] leading-[1.65] sm:text-[16px] sm:leading-[1.7]">
          With more than 10 million visitors making their way to Nairobi each
          year, the momentum is real.
        </p>
        <p className="mt-4 text-[15px] leading-[1.65] sm:mt-5 sm:text-[16px] sm:leading-[1.7]">
          As a Visit Nairobi partner, your business is connected to the city&apos;s
          official tourism network. Whether your customers are leisure travelers,
          meeting planners, or convention groups, your partnership puts you in
          front of the people who are actively choosing Nairobi.
        </p>
        <p className="mt-4 text-[15px] leading-[1.65] sm:mt-5 sm:text-[16px] sm:leading-[1.7]">
          Visibility, referrals, promotion, and a community of 1000s of
          businesses all moving together.
        </p>
        <p className="mt-5 text-[15px] font-bold leading-[1.65] sm:mt-6 sm:text-[16px] sm:leading-[1.7]">
          We are your advocate. Ready to move with us?
        </p>
      </div>

      <div className="relative h-[clamp(240px,46vw,460px)] overflow-hidden bg-[#1a2438]">
        <Image
          src="/photos/Brew_Line_Tours_Group_Cheers.jpeg"
          alt="Friends toasting drinks around a lively table"
          fill
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
