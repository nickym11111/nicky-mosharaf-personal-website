export default function Hero() {
  return (
    <section className="flex flex-col justify-center px-8 pt-40 pb-28">
      <div className="max-w-5xl mx-auto w-full">
        <h1 className="font-serif text-7xl sm:text-8xl lg:text-9xl font-semibold leading-none tracking-tight text-stone-900 mb-10">
          Nicky
          <br />
          <span className="italic text-green">Mosharaf.</span>
        </h1>

        <p className="text-sm text-stone-400 tracking-wide">
          Software engineer · Boston, MA
        </p>
      </div>
    </section>
  );
}
