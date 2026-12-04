const Quote = () => {
  return (
    <div className="relative flex w-full h-80 text-center justify-center items-center overflow-hidden">
      <figure className="relative w-full h-fit px-4 z-10">
        <blockquote className="text-2xl sm:text-3xl italic text-gray-500 text-center leading-snug">
          <q>
            Any sufficiently advanced technology
            <br className="hidden sm:block" /> is indistinguishable from magic.
          </q>
        </blockquote>
        <figcaption className="mt-4 font-mono text-xs tracking-widest uppercase text-gray-400">
          — Arthur C. Clarke
        </figcaption>
      </figure>
      <div className="absolute bottom-0 right-0" style={{ opacity: 0.2 }}>
        <img src="/assets/mascot.png" alt="" className="h-80" />
      </div>
    </div>
  );
};

export default Quote;
