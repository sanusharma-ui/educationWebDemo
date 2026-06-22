import { PageHero, Shell } from "../components";
import { articles } from "../data";

export default function BlogPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="Blog / News"
          title="Educational articles and institute updates."
          text="Demo content for study strategies, exam news, coding projects, and learner motivation."
        />
        <section className="blog-grid section">
          {articles.map((article) => (
            <article key={article.slug} className="blog-card">
              <span>{article.tag} - {article.time}</span>
              <h2>{article.title}</h2>
              <p>Practical guidance, examples, and checklists for students and parents.</p>
            </article>
          ))}
        </section>
      </main>
    </Shell>
  );
}
