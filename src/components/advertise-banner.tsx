export function AdvertiseBanner() {
  return (
    <section
      id="advertise"
      className="flex items-center justify-center bg-[#F1F2F0] px-[max(1rem,10vw)] py-10 sm:px-[14vw] sm:py-12 md:px-[18vw] md:py-14"
    >
      <a
        href="#advertise"
        className="flex w-full max-w-[52rem] items-center justify-center rounded-md bg-[#F7E590] px-6 py-8 text-center transition hover:brightness-[0.98] sm:rounded-lg sm:px-10 sm:py-10 md:py-11"
      >
        <span className="text-[1.05rem] font-extrabold tracking-[0.06em] text-[#0B1E4A] sm:text-[1.25rem] md:text-[1.4rem]">
          ADVERTISE HERE
        </span>
      </a>
    </section>
  );
}
