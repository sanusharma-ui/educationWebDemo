import { PageHero, Shell } from "../components";

export default function ContactPage() {
  return (
    <Shell>
      <main>
        <PageHero
          kicker="Contact Us"
          title="Visit the demo campus or send an enquiry."
          text="Apex Learning Hub, 2nd Floor, Apex Tower, Sector 62, Noida. Phone: +91 98765 43210."
        />
        <section className="form-section">
          <form className="smart-form" action="https://formspree.io/f/xzzalyve" method="POST">
            <input type="hidden" name="formType" value="contact" />
            <label>Name<input name="name" placeholder="Your name" required /></label>
            <label>Phone<input name="phone" type="tel" placeholder="+91" required /></label>
            <label>Email<input name="email" type="email" placeholder="student@example.com" /></label>
            <label>Interested in<select name="course" defaultValue="JEE"><option>JEE</option><option>NEET</option><option>Boards</option><option>Programming</option></select></label>
            <label>Message<textarea name="message" placeholder="How can we help?" required /></label>
            <button className="button primary" type="submit">Send Message</button>
          </form>
          <aside className="map-card">
            <span>Map Preview</span>
            <div className="map-grid"><b>Apex Learning Hub</b></div>
            <p>Sector 62 Metro - 900m | Demo parking available | Counselling by appointment</p>
          </aside>
        </section>
      </main>
    </Shell>
  );
}
