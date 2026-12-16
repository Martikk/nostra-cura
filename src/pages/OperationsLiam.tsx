import { Link } from "react-router-dom";
import Footer from "../components/layout/Footer";
import "./OperationsLiam.css";

const portrait = (width: number) =>
  `https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_${width}/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg`;

/**
 * Operations profile for Liam. Draft biography pending his approval; it restates
 * only facts already published on the People biography.
 */
export default function OperationsLiam() {
  return (
    <>
      <main id="main-content" className="opsprofile">
        <div className="opsprofile__inner">
          <div className="opsprofile__photo">
            <img
              src={portrait(700)}
              srcSet={`${portrait(480)} 480w, ${portrait(700)} 700w, ${portrait(980)} 980w`}
              sizes="(max-width: 900px) 70vw, 420px"
              alt="Liam Dillon portrait" width={700} height={1050} fetchPriority="high" decoding="async"
            />
          </div>

          <div className="opsprofile__content">
            <p className="opsprofile__division">Operations Consulting</p>
            <h1 className="opsprofile__title">Liam Dillon</h1>
            <p className="opsprofile__role">Founder &amp; Consultant</p>

            <p>Liam has spent over 15 years working in the construction industry, starting in the trades and moving into project management and leadership.</p>
            <p>Through Operations Consulting he works alongside owners, estimators and project teams on the work behind the building: project management, estimating and the day-to-day running of a construction business.</p>

            <ul className="opsprofile__facts" aria-label="Background">
              <li><strong>15+ years</strong> in construction</li>
              <li><strong>Red Seal endorsed</strong> Refrigeration Mechanic</li>
              <li><strong>PMP certified</strong> Project Manager</li>
              <li><strong>Founder</strong> of NCCG Inc.</li>
            </ul>

            <div className="opsprofile__actions">
              <Link className="nc-action" to="/operations/#contact">Contact Us</Link>
              <Link className="nc-action opsprofile__ghost" to="/operations/#team">Back to Our Team</Link>
            </div>
            <p className="opsprofile__story">Looking for the person behind the work? <Link to="/liam/">Read Liam’s Story</Link>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
