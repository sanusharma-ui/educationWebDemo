import { PageHero, Shell } from "../components";
import { teachers } from "../data";

export default function FacultyPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="Faculty"
          title="Teachers who mix subject command with real mentoring."
          text="Demo faculty profiles for Apex Learning Hub across science, boards, and programming."
        />
        <section className="faculty-grid section">
          {teachers.map((teacher) => (
            <article key={teacher.name} className="faculty-card">
              <div className="avatar">{teacher.name.split(" ").map((part) => part[0]).join("")}</div>
              <span>{teacher.exp} experience</span>
              <h2>{teacher.name}</h2>
              <strong>{teacher.role}</strong>
              <p>{teacher.focus}</p>
              <small>{teacher.stat}</small>
            </article>
          ))}
        </section>
      </main>
    </Shell>
  );
}
