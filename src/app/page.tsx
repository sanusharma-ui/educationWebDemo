import Link from "next/link";
import type { CSSProperties } from "react";
import { CourseCard, Shell } from "./components";
import { courses, testimonials, toppers } from "./data";

export default function Home() {
  return (
    <Shell>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Admissions Open 2026</p>
            <h1>Apex Learning Hub</h1>
            <p>
              Exam prep that feels sharp, personal, and measurable. Live classes, mentor rooms,
              analytics, and doubt support for JEE, NEET, Boards, and Programming.
            </p>
            <div className="hero-actions">
              <Link href="/admissions" className="button primary">Start Admission</Link>
              <Link href="/courses" className="button secondary">Explore Courses</Link>
            </div>
            <div className="hero-trust" aria-label="Apex highlights">
              <span><b>96%</b> board average</span>
              <span><b>14.8K</b> doubts cleared</span>
              <span><b>32</b> expert mentors</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Student performance dashboard preview">
            <div className="orbit-ring ring-one" />
            <div className="orbit-ring ring-two" />
            <div className="floating-card rank-card">
              <span>Live Rank Predictor</span>
              <strong>99.4%ile</strong>
            </div>
            <div className="dashboard-card">
              <div className="pulse-line" />
              <h2>Weekly Growth OS</h2>
              <div className="metric-row"><span>Physics</span><b>84%</b><i style={{ "--score": "84%" } as CSSProperties} /></div>
              <div className="metric-row"><span>Biology</span><b>91%</b><i style={{ "--score": "91%" } as CSSProperties} /></div>
              <div className="metric-row"><span>Coding Sprint</span><b>12 projects</b><i style={{ "--score": "72%" } as CSSProperties} /></div>
              <div className="mentor-row">
                <span>A</span><span>M</span><span>R</span>
                <b>Mentor room live</b>
              </div>
              <div className="scan-grid" />
            </div>
            <div className="floating-card doubt-card">
              <span>Doubts cleared</span>
              <strong>14,800+</strong>
            </div>
          </div>
        </section>

        <section className="stats-band">
          {["4 flagship programs", "32 expert mentors", "1200+ demo learners", "96% board average"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Courses</p>
            <h2>Choose the track that matches your ambition.</h2>
          </div>
          <div className="course-grid">
            {courses.map((course) => <CourseCard key={course.slug} course={course} />)}
          </div>
        </section>

        <section className="section split">
          <div>
            <p className="eyebrow">Mission & Vision</p>
            <h2>Make rigorous learning feel clear, measurable, and human.</h2>
          </div>
          <p>
            Apex Learning Hub blends classroom discipline with 2026-ready product thinking:
            AI-assisted practice plans, feedback loops, mentor rooms, and parent-ready progress stories.
          </p>
        </section>

        <section className="learning-lab">
          <div>
            <p className="eyebrow">Learning Lab</p>
            <h2>Every week turns into a visible action plan.</h2>
          </div>
          <div className="lab-steps">
            {["Diagnose", "Practice", "Review", "Improve"].map((step, index) => (
              <article key={step} className="reveal" style={{ "--delay": `${index * 90}ms` } as CSSProperties}>
                <span>0{index + 1}</span>
                <h3>{step}</h3>
                <p>{["Find weak chapters fast.", "Solve targeted drills.", "Discuss mistakes with mentors.", "Track the next jump."][index]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Success Stories</p>
            <h2>Demo results that show the promise.</h2>
          </div>
          <div className="topper-strip">
            {toppers.map((topper) => (
              <article key={topper.name}>
                <span>{topper.course} / {topper.year}</span>
                <h3>{topper.name}</h3>
                <p>{topper.result}</p>
              </article>
            ))}
          </div>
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

        <section className="cta">
          <p className="eyebrow">Admissions Open</p>
          <h2>Book a demo class and get a personalized study roadmap.</h2>
          <div className="cta-actions">
            <Link href="/admissions" className="button light">Apply Now</Link>
            <Link href="/contact" className="button ghost">Contact Apex</Link>
          </div>
        </section>
      </main>
    </Shell>
  );
}
