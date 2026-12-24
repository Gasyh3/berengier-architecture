"use client";

export default function Error() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <h1 className="text-4xl font-semibold text-slate-900 sm:text-5xl">Une erreur est survenue</h1>
      <p className="mt-6 text-lg text-slate-700">
        Merci de réessayer dans quelques instants.
      </p>
    </div>
  );
}
