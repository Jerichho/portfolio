import SectionHeading from "@/components/SectionHeading";

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="portfolio-section">
      <SectionHeading id="experience-heading" title="Experience" />
      <article className="work-entry">
        <div>
          <h3 className="entry-title">Cognizant</h3>
          <p>Quality Engineer</p>
          <p className="entry-date"><time dateTime="2026-09">Sept 2026</time> – Present</p>
        </div>
        <div>
          <p>I test browser workflows with Playwright, Cypress, and Selenium. For APIs, I use Postman to check
            what happens with valid requests, missing data, and invalid inputs. Our regression tests run through Maven, Jenkins, and GitLab CI/CD.</p>
          <p>On a testing capstone, our seven-agent system generated 34 Playwright spec files across three modules.
            My part included checking that the TypeScript compiled and that the test runner could find the specs.</p>
        </div>
      </article>
      <div className="work-entry education">
        <div>
          <h3 className="entry-title">DePaul University</h3>
          <p className="entry-date">Chicago · June 2026</p>
        </div>
        <div>
          <p>B.S. in Computer Science, Software Development concentration.</p>
          <p className="credentials"><strong>Credentials</strong><br />AWS Certified Cloud Practitioner · Linux Foundation LFD103 · IBM Z Xplore (Concepts &amp; Advanced)</p>
        </div>
      </div>
    </section>
  );
}
