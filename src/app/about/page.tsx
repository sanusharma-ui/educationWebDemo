import { PageHero, Shell } from "../components";

export default function AboutPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="About Us"
          title="A coaching hub designed like a modern learning lab."
          text="Apex Learning Hub is a demo institute built around clear teaching, measurable practice, and student confidence."
        />
        <section className="section split">
          <div>
            <p className="eyebrow">Coaching Introduction</p>
            <h2>From first diagnostic test to final result day, every learner gets a visible path.</h2>
          </div>
          <p>
            We combine expert classroom sessions, digital assignments, performance analytics, doubt rooms,
            mentor check-ins, and parent updates into one focused academic journey.
          </p>
        </section>
        <section className="feature-grid">
          <article><span>01</span><h3>Mission</h3><p>Make exam preparation structured, adaptive, and emotionally sustainable.</p></article>
          <article><span>02</span><h3>Vision</h3><p>Become the most trusted future-skills coaching brand for ambitious students.</p></article>
          <article><span>03</span><h3>Method</h3><p>Teach concepts deeply, test frequently, review honestly, and personalize the next step.</p></article>
        </section>
      </main>
    </Shell>
  );
}
