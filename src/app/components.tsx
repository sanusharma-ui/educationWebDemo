import Link from "next/link";
import { navItems, courses } from "./data";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export function Header() {
  return (
    <header className="nav-wrap">
      <Link href="/" className="brand" aria-label="Apex Learning Hub home">
        <span className="brand-mark">A</span>
        <span>Apex Learning Hub</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href="/admissions" className="nav-cta">
        Apply
      </Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <p className="eyebrow">Apex Learning Hub</p>
        <h2>Future-ready coaching for ambitious learners.</h2>
      </div>
      <div className="footer-grid">
        <div>
          <strong>Programs</strong>
          {courses.map((course) => (
            <Link key={course.slug} href={`/courses/${course.slug}`}>
              {course.title}
            </Link>
          ))}
        </div>
        <div>
          <strong>Visit</strong>
          <span>2nd Floor, Apex Tower</span>
          <span>Sector 62, Noida</span>
          <span>Mon-Sat, 8 AM-8 PM</span>
        </div>
        <div>
          <strong>Connect</strong>
          <span>hello@apexlearning.demo</span>
          <span>+91 98765 43210</span>
          <span>Instagram / YouTube / LinkedIn</span>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-hero">
      <span className="page-hero-glow" aria-hidden="true" />
      <p className="eyebrow">{kicker}</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

export function CourseCard({ course }: { course: (typeof courses)[number] }) {
  return (
    <Link href={`/courses/${course.slug}`} className="course-card reveal">
      <div className={`course-orb bg-gradient-to-br ${course.gradient}`} />
      <span>{course.badge}</span>
      <h3>{course.title}</h3>
      <p>{course.summary}</p>
      <div className="course-meta">
        <strong>{course.duration}</strong>
        <strong>{course.fees}</strong>
      </div>
    </Link>
  );
}
