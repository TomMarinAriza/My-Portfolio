export default function Contacto() {
  return (
    <section
      id="contacto"
      className="panel reveal reveal-delay-3 grid gap-6 rounded-3xl p-10 lg:grid-cols-[1.1fr_0.9fr]"
    >
      <div className="flex flex-col gap-4">
        <p className="hud-label">Contacto</p>
        <h2 className="font-display text-3xl sm:text-4xl">
          ¿Tienes un juego en mente?
        </h2>
        <p className="hud-line text-sm leading-6 text-[color:var(--muted)]">
          Trabajo en gameplay, prototipos y diseño de sistemas para videojuegos. Me interesa
          colaborar con equipos que convierten ideas en experiencias jugables. Si quieres
          hablar de un proyecto, escríbeme.
        </p>
      </div>
      <div className="flex flex-col gap-4 text-sm">
        <a
          className="contact-link panel rounded-2xl px-5 py-4 text-xs tracking-[0.12em]"
          href="mailto:tomasmarinariza@gmail.com"
        >
          tomasmarinariza@gmail.com
        </a>
        <a
          className="contact-link panel rounded-2xl px-5 py-4 text-xs tracking-[0.28em]"
          href="https://www.linkedin.com/in/tomas-marin-ariza"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
