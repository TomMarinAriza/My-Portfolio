export default function Perfil() {
  return (
    <section
      id="perfil"
      className="panel reveal grid gap-10 rounded-sm p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]"
    >
      <div className="flex flex-col gap-6">
        <div className="animus-status text-[0.6rem] uppercase tracking-[0.3em] text-[color:var(--muted)]">
          sincronización de memoria · portafolio
        </div>
        <h1 className="animus-title font-display text-4xl leading-tight sm:text-5xl">
          Tomás Marín
          <span className="text-[color:var(--accent)]"> Ariza</span>
          <br />
          <span className="text-2xl tracking-[0.35em] text-[color:var(--muted)] sm:text-3xl">
            Game Developer
          </span>
        </h1>
        <p className="hud-line max-w-xl text-sm leading-6 text-[color:var(--muted)]">
          Desarrollador de videojuegos enfocado en gameplay, prototipado y diseño de
          niveles. Combino diseño y programación para convertir ideas en sistemas jugables,
          claros y fáciles de iterar.
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="neo-button primary" href="#contacto">
            Contratar
          </a>
          <a className="neo-button" href="/cv.pdf" download="CV-Tomas-Marin.pdf">
            Ver CV
          </a>
        </div>
        <div className="profile-detail panel mt-2 rounded-sm p-5">
          <p className="panel-title">Competencias</p>
          <ul className="mt-4 space-y-3 text-[0.6rem] uppercase tracking-[0.25em] text-[color:var(--foreground)]">
            <li>
              <div className="flex items-center justify-between gap-4">
                <span>Gameplay</span>
                <span className="text-[color:var(--accent)]">95</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[color:var(--surface)]">
                <div className="competency-meter-fill h-full w-[95%] rounded-full bg-[color:var(--accent)]" />
              </div>
            </li>
            <li>
              <div className="flex items-center justify-between gap-4">
                <span>UI</span>
                <span className="text-[color:var(--accent)]">88</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[color:var(--surface)]">
                <div className="competency-meter-fill h-full w-[88%] rounded-full bg-[color:var(--accent)]" />
              </div>
            </li>
            <li>
              <div className="flex items-center justify-between gap-4">
                <span>Prototipos</span>
                <span className="text-[color:var(--accent)]">90</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[color:var(--surface)]">
                <div className="competency-meter-fill h-full w-[90%] rounded-full bg-[color:var(--accent)]" />
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div
          className="portrait-frame"
          role="img"
          aria-label="Espacio reservado para la foto de Tomás Marín Ariza"
        >
          <div className="portrait-placeholder" aria-hidden="true">
            <svg viewBox="0 0 88 110" fill="none">
              <circle cx="44" cy="31" r="18" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M12 101c2-24 13-36 32-36s30 12 32 36H12Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="panel-title">Retrato del desarrollador</p>
            <p className="mt-2 text-[0.58rem] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Espacio reservado para tu foto
            </p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="profile-detail panel rounded-sm p-5">
            <p className="panel-title">Disponibilidad //</p>
            <ul className="mt-4 space-y-2 text-xs uppercase tracking-[0.25em] text-[color:var(--muted)]">
              <li>&gt; Freelance</li>
              <li>&gt; Indie Team</li>
              <li>&gt; Contrato</li>
            </ul>
          </div>
          <div className="profile-detail panel rounded-sm p-5">
            <p className="panel-title">Áreas de trabajo</p>
            <ul className="mt-4 space-y-2 text-[0.6rem] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              <li>&gt; Diseño de niveles</li>
              <li>&gt; Game feel</li>
              <li>&gt; Sistemas de combate</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
