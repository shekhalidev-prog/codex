export function AtmosphereLayer() {
  const embers = Array.from({ length: 14 });
  const dust = Array.from({ length: 22 });

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base darkness + warm candle pools */}
      <div className="absolute inset-0 bg-background" />
      <div className="animate-flicker absolute -left-24 top-1/4 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--ember)_18%,transparent),transparent_65%)] blur-3xl" />
      <div className="animate-flicker absolute -right-32 bottom-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--crimson)_16%,transparent),transparent_65%)] blur-3xl [animation-delay:2.4s]" />

      {/* fog */}
      <div className="animate-fog absolute inset-x-[-20%] bottom-[-10%] h-2/3 bg-[radial-gradient(60%_50%_at_50%_100%,color-mix(in_oklab,var(--secondary)_55%,transparent),transparent_70%)] opacity-60 blur-2xl" />

      {/* dust */}
      {dust.map((_, i) => (
        <span
          key={`d-${i}`}
          className="absolute h-[3px] w-[3px] rounded-full bg-bronze/40"
          style={{
            left: `${(i * 4.7 + 3) % 100}%`,
            bottom: `-${(i * 7) % 40}px`,
            animation: `codex-drift ${16 + (i % 9) * 3}s linear ${i * 0.9}s infinite`,
          }}
        />
      ))}

      {/* red embers */}
      {embers.map((_, i) => (
        <span
          key={`e-${i}`}
          className="absolute h-[4px] w-[4px] rounded-full bg-ember shadow-[0_0_10px_var(--ember)]"
          style={{
            left: `${(i * 7.3 + 8) % 100}%`,
            bottom: `-${(i * 11) % 60}px`,
            animation: `codex-drift ${20 + (i % 7) * 4}s linear ${i * 1.6}s infinite`,
          }}
        />
      ))}

      {/* grain + vignette */}
      <div className="grain-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_45%,transparent_45%,oklch(0_0_0/0.82)_100%)]" />
    </div>
  );
}
