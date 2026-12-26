import Footer from "../components/layout/Footer";
import Contact from "../sections/Contact";
import { workbooks } from "../content/workbooks";
import "./Workbooks.css";

function WorkbookCover({ book }: { book: (typeof workbooks)[number] }) {
  return (
    <div className="workbook-cover" role="img" aria-label={book.title + (book.phase ? ", " + book.phase : "")}>
      <div className="workbook-cover__details" aria-hidden="true" />
      <div className="workbook-cover__type" aria-hidden="true">
        <span className="workbook-cover__the">THE</span>
        <span className="workbook-cover__name">{book.coverTitle}<br />PLAN</span>
        <span className="workbook-cover__audience">{book.audience}</span>
        {book.phase && <span className="workbook-cover__phase">{book.phase.replace("—", "–")}</span>}
      </div>
    </div>
  );
}

export default function Workbooks() {
  return (
    <>
      <main className="workbooks liam liam--light" id="main-content">
        <section className="workbooks__intro wb-container">
          <img className="workbooks__intro-photo" src="/images/workbooks/notebook.webp" alt="Open notebook and pen in a naturally lit setting" width={1100} height={576} fetchPriority="high" />
          <div>
            <h1>The NCCG Workbooks</h1>
            <p className="wb-lead">Practical resources for personal and professional development.</p>
            <p>Life and work in construction come with a wide range of demands, responsibilities and pressures. Finding the time to step away from those demands and consider how we are managing them is not always easy.</p>
            <p>Our workbooks have been developed to provide individuals and management teams with a structured opportunity to reflect, develop a better understanding of their circumstances and make more informed decisions.</p>
            <p>Grounded in experience and designed with practicality in mind, these resources can be worked through independently or with the support of NCCG.</p>
          </div>
        </section>
        <section className="workbooks__approach wb-container" aria-labelledby="workbook-approach">
          <h2 id="workbook-approach">The NCCG Approach</h2>
          <p className="wb-statement">Understanding where we are.<br /><span>Making better decisions about where we go.</span></p>
          <div className="wb-reading">
            <p>We believe meaningful improvement begins with understanding. Before making changes in our lives, our workplaces or our organizations, it is important to develop a clear understanding of our current circumstances.</p>
            <p>Our workbooks are built around this principle. Rather than providing predetermined answers or prescribing a particular path forward, they encourage reflection, honest observation and considered decision-making.</p>
            <p>Each workbook provides structure and guidance while recognizing that every individual, team and organization is different.</p>
          </div>
        </section>
        <section className="workbooks__collection wb-container" aria-labelledby="workbooks-title">
          <h2 id="workbooks-title">Our Workbooks</h2>
          {workbooks.map((book, index) => (
            <article key={book.key} className={"workbook-row" + (index % 2 ? " workbook-row--reverse" : "")} aria-labelledby={book.key}>
              <WorkbookCover book={book} />
              <div className="workbook-row__copy">
                <h3 id={book.key}>{book.title}</h3>
                {book.phase && <p className="workbook-row__phase">{book.phase}</p>}
                <p className="wb-lead">{book.lead}</p>
                {book.paragraphs.map(text => <p key={text}>{text}</p>)}
              </div>
            </article>
          ))}
        </section>
        <section className="workbooks__closing wb-container">
          <blockquote>“Better decisions begin with a better understanding.”</blockquote>
        </section>
        <Contact workbook />
      </main>
      <Footer />
    </>
  );
}
