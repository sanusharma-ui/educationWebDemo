import { PageHero, Shell } from "../components";
import { testimonials, toppers } from "../data";

export default function ResultsPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="Results"
          title="Toppers and success stories from the Apex demo wall."
          text="A showcase of sample ranks, scores, projects, and student reviews for presentation use."
        />
        <section className="topper-strip section">
          {toppers.map((topper) => (
            <article key={topper.name}>
              <span>{topper.course} / {topper.year}</span>
              <h3>{topper.name}</h3>
              <p>{topper.result}</p>
            </article>
          ))}
        </section>
        <section className="testimonials">
          {testimonials.map((item) => (
            <article key={item.name} className="testimonial-card">
              <p>&ldquo;{item.text}&rdquo;</p>
              <strong>{item.name}</strong>
              <span>{item.score}</span>
            </article>
          ))}
        </section>
      </main>
    </Shell>
  );
}
