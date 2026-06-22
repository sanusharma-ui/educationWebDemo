import { PageHero, Shell } from "../components";

export default function AdmissionsPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="Admissions"
          title="Apply for a demo batch at Apex Learning Hub."
          text="This sample form shows how students can request counselling, course selection, and batch preference."
        />
        <section className="form-section">
          <form className="smart-form" action="https://formspree.io/f/xzzalyve" method="POST">
            <input type="hidden" name="formType" value="admission" />
            <label>Student name<input name="studentName" placeholder="Enter full name" required /></label>
            <label>Parent phone<input name="parentPhone" type="tel" placeholder="+91" required /></label>
            <label>Email<input name="email" type="email" placeholder="student@example.com" required /></label>
            <label>Course<select name="course" defaultValue="JEE"><option>JEE</option><option>NEET</option><option>Boards</option><option>Programming</option></select></label>
            <label>Class / target year<input name="targetYear" placeholder="Class 11, 2027 attempt" /></label>
            <label>Message<textarea name="message" placeholder="Tell us about your goals" /></label>
            <button className="button primary" type="submit">Submit Demo Form</button>
          </form>
          <aside className="admission-panel">
            <h2>Admission Flow</h2>
            <p>1. Diagnostic test</p>
            <p>2. Counsellor discussion</p>
            <p>3. Batch recommendation</p>
            <p>4. Fee plan and onboarding</p>
          </aside>
        </section>
      </main>
    </Shell>
  );
}
