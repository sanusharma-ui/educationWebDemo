import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "../../components";
import { courses, teachers } from "../../data";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  if (!course) notFound();

  return (
    <Shell>
      <main>
        <section className="course-detail-hero">
          <div>
            <p className="eyebrow">{course.badge}</p>
            <h1>{course.title} Coaching</h1>
            <p>{course.summary}</p>
          </div>
          <aside>
            <span>Duration</span><strong>{course.duration}</strong>
            <span>Fees</span><strong>{course.fees}</strong>
            <span>Seats</span><strong>{course.seats}</strong>
          </aside>
        </section>
        <section className="detail-grid">
          <article>
            <h2>Syllabus</h2>
            {course.syllabus.map((item) => <p key={item}>{item}</p>)}
          </article>
          <article>
            <h2>What students get</h2>
            {course.outcomes.map((item) => <p key={item}>{item}</p>)}
          </article>
          <article>
            <h2>Faculty</h2>
            {teachers.slice(0, 2).map((teacher) => <p key={teacher.name}>{teacher.name} - {teacher.role}</p>)}
          </article>
        </section>
        <section className="cta">
          <p className="eyebrow">Ready for {course.title}?</p>
          <h2>Submit the admission form and book a free counselling slot.</h2>
          <Link href="/admissions" className="button primary">Apply Now</Link>
        </section>
      </main>
    </Shell>
  );
}
