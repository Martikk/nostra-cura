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
          <div className="workbooks__photo-frame">
            <img className="workbooks__intro-photo" src="/images/workbooks/notebook.webp" alt="Open notebook and pen in a naturally lit setting" width={1100} height={576} fetchPriority="high" />
          </div>
          <div>
            <h1>The NCCG Workbooks</h1>
            <p className="wb-lead">Practical resources for personal and professional development.</p>
            <p>Our workbooks provide individuals and management teams with a structured opportunity to step away from everyday demands, reflect on their circumstances and consider how they would like to move forward.</p>
            <p>Grounded in experience and designed with practicality in mind, these resources encourage reflection, understanding and informed decision-making.</p>
            <p>Each workbook can be worked through independently or with the support of NCCG.</p>
          </div>
        </section>
        <section className="workbooks__collection wb-container" aria-label="Workbooks">
          {workbooks.map((book, index) => (
            <article key={book.key} className={"workbook-row" + (index % 2 ? " workbook-row--reverse" : "")} aria-labelledby={book.key}>
              <WorkbookCover book={book} />
              <div className="workbook-row__copy">
                <h2 id={book.key}>{book.title}</h2>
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
