import { CourseCard, PageHero, Shell } from "../components";
import { courses } from "../data";

export default function CoursesPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="Courses"
          title="Focused programs for entrance exams, boards, and future skills."
          text="Every course includes live classes, recorded support, doubt resolution, assessments, and demo analytics."
        />
        <section className="course-grid section">
          {courses.map((course) => <CourseCard key={course.slug} course={course} />)}
        </section>
      </main>
    </Shell>
  );
}
