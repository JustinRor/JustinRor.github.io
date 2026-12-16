export default function App() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-bold mb-2 pixel-font">
          <span className="block text-4xl text-[#FF7518]">
            Justin Rorije
          </span>
          <br />
          <span className="block text-2xl text-[#8B0000] pixel-font">
            Prachtige Portfolio
          </span>
        </h1>

        <p className="text-lg text-(--muted) leading-relaxed mb-8">
          Dit is de home page van het Portfolio.
        </p>

        <div className="bg-(--surface) border border-(--bordercolor) rounded-lg p-6">
          <div className="text-sm text-(--muted) space-y-1">
            <p>✔ Tailwind actief</p>
            <p>✔ Thema geladen</p>
            <p>✔ Eerste UI werkt</p>
          </div>
        </div>
      </div>
    </main>
  );
}