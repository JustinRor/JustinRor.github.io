const checks = ["Tailwind actief", "Thema geladen", "Eerste UI werkt"];

// Vaste posities, zodat de vonken niet verspringen bij elke render
const embers = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: i % 3 === 0 ? 6 : 4,
  color: i % 2 ? "#FF7518" : "#c1121f",
  duration: `${7 + (i % 6) * 1.5}s`,
  delay: `-${(i * 1.3) % 11}s`,
}));

export default function App() {
  return (
    <main className="pf-hero">
      <div className="pf-sun" aria-hidden="true" />
      <div className="pf-floor" aria-hidden="true">
        <div className="pf-grid" />
      </div>
      {embers.map((e, i) => (
        <span
          key={i}
          className="pf-ember"
          aria-hidden="true"
          style={{
            left: e.left,
            width: e.size,
            height: e.size,
            background: e.color,
            animationDuration: e.duration,
            animationDelay: e.delay,
          }}
        />
      ))}

      <div className="pf-wrap">
        <div>
          <h1 className="pf-title font-bold pixel-font">
            <span className="pf-name pixel-font">Justin Rorije</span>
            <span className="pf-sub pixel-font">Prachtige Portfolio</span>
          </h1>
          <div className="pf-bar" aria-hidden="true" />
          <p className="pf-intro">Dit is de home page van het Portfolio.</p>
        </div>

        <div className="pf-terminal">
          <div className="pf-dots" aria-hidden="true">
            <i /><i /><i />
          </div>
          <ul className="pf-lines">
            {checks.map((check, i) => (
              <li key={check} style={{ animationDelay: `${0.4 + i * 0.4}s` }}>
                <b>✔</b> {check}
              </li>
            ))}
          </ul>
          <span className="pf-cursor" aria-hidden="true" />
        </div>
      </div>
    </main>
  );
}