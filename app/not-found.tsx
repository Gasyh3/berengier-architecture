export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <h1 className="text-4xl font-semibold text-slate-900 sm:text-5xl">Page introuvable</h1>
      <p className="mt-6 text-lg text-slate-700">
        La page que vous recherchez n’existe pas ou a été déplacée.
      </p>
    </div>
  );
}
