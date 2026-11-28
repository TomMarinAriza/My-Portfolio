import Image from "next/image";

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
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="profile-avatar relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[color:var(--accent)] sm:h-24 sm:w-24">
            <Image
              src="/foto-tomas.jpeg"
              alt="Retrato de Tomás Marín Ariza"
              fill
              priority
              sizes="(min-width: 640px) 96px, 80px"
              className="scale-[1.45] object-cover object-[center_8%] [transform-origin:center_24%]"
            />
          </div>
          <h1 className="animus-title font-display text-3xl leading-tight sm:text-5xl">
            <span className="block whitespace-nowrap">
              Tomás Marín<span className="text-[color:var(--accent)]"> Ariza</span>
            </span>
            <span className="mt-1 block text-lg tracking-[0.2em] text-[color:var(--muted)] sm:text-2xl">
              Game Developer
            </span>
          </h1>
        </div>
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
