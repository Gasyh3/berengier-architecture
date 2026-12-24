export default function IntroStatement() {
  return (
    <section
      id="statement"
      className="relative flex min-h-screen min-h-svh w-full items-center justify-center bg-darkbase py-16"
    >
      <h2 className="sr-only">Message d’introduction</h2>
      <div className="mx-auto w-full max-w-6xl px-6 text-center">
        <p className="font-reboleta text-3xl font-light leading-snug text-white/90 sm:text-4xl lg:text-5xl">
          Vous avez un projet d’aménagement ?
        </p>
        <p className="mt-3 font-reboleta text-3xl font-light leading-snug text-[#B9AB8E] sm:text-4xl lg:text-5xl">
          Je transforme vos idées en réalité concrète.
        </p>
      </div>
    </section>
  );
}
