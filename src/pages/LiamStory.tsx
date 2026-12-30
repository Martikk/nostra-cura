import Contact from "../sections/Contact";
import Footer from "../components/layout/Footer";
import "./LiamStory.css";

export default function LiamStory() {
  return (
    <main
      id="main-content"
      className="liam liam--light"
    >
      {/* ===== WELCOME (split) ===== */}
      <section className="liam__welcome">
        <div className="welcome__inner container">
<div className="welcome__photo">
  <img
    src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_700,dpr_auto/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg"
    srcSet="
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_480,dpr_auto/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg 480w,
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_700,dpr_auto/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg 700w,
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_980,dpr_auto/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg 980w
    "
    sizes="(max-width: 980px) 60vw, 520px"
    alt="Liam Dillon portrait"
    fetchPriority="high"
    width={700}
    height={1050}
    loading="eager"
    decoding="async"
  />
</div>

          <div className="welcome__content">
            <h1 className="welcome__title">
              Meet Liam Dillon
            </h1>

            <p className="welcome__lead">I've spent over 15 years working in the construction industry, starting in the trades and eventually moving into project management and leadership.</p>
            <p className="welcome__lead">Along the way, I've experienced professional success, personal struggles, setbacks, and new beginnings. Those experiences have taught me that building a successful career or business means very little if we lose sight of the people behind it.</p>
            <p className="welcome__lead">That's why I founded Nostra Cura Consulting Group Inc. — to bring together my professional experience, personal lessons, and belief that we can build better businesses while building better lives.</p>
          </div>
        </div>
      </section>

      {/* ===== HERO ===== */}
      <section className="liam__hero">
        <div className="liam__hero-bg" aria-hidden />
        <div className="liam__hero-glow" aria-hidden />
        <div className="liam__hero-inner reveal up">
          <h2 className="liam__title">
            From the trades to leadership. <br className="md" />
            A different perspective on success.
          </h2>

          <div className="liam__badges">
            <span
              className="badge"


            >
              15+ Years <em>in Construction</em>
            </span>
            <span
              className="badge"


            >
              Red Seal Endorsed <em>Refrigeration Mechanic</em>
            </span>
            <span
              className="badge"


            >
              PMP Certified <em>Project Manager</em>
            </span>
            <span
              className="badge"


            >
              Founder &amp; Consultant <em>NCCG Inc.</em>
            </span>
          </div>
        </div>

        <div className="marquee" aria-hidden>
          <div className="marquee__track">
            <span>integrity • people first • quality • growth • purpose • </span>
            <span>integrity • people first • quality • growth • purpose • </span>
            <span>integrity • people first • quality • growth • purpose • </span>
          </div>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="liam__intro">
        <div className="container">
<p className="lead">One thing I've learned over the years is that everyone has a story. We all experience challenges, make mistakes, learn lessons, and find our own way forward.</p>
<p className="lead">I've worked alongside some incredible people and seen firsthand how much leadership, workplace culture, and the decisions we make can affect our lives, both professionally and personally.</p>
<p className="lead">I believe good business doesn't need to be complicated, and good leadership doesn't need to be intimidating. It starts with treating people well, communicating honestly, taking responsibility, and continually looking for ways to improve.</p>
<p className="lead">These are the principles I believe in, the values I try to live by, and the foundation of Nostra Cura Consulting Group Inc.</p>

        </div>
      </section>

      {/* ===== CHAPTERS ===== */}
      <section className="liam__chapters">
        <div className="container">
          <article className="chapter reveal fade">
<div className="chapter__media">
<img
  width={1000}
  height={1500}
  className="ph-img"
  src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_640/liam/68ee59cb0deae2deb8dba77b_2_Liam_bwumbk.jpg"
  srcSet="
    https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_400/liam/68ee59cb0deae2deb8dba77b_2_Liam_bwumbk.jpg 400w,
    https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_640/liam/68ee59cb0deae2deb8dba77b_2_Liam_bwumbk.jpg 640w,
    https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_900/liam/68ee59cb0deae2deb8dba77b_2_Liam_bwumbk.jpg 900w
  "
  sizes="(max-width:700px) calc(100vw - 56px), 360px"
  alt=""
  loading="lazy"
  decoding="async"
/>
</div>
            <div className="chapter__content">
              <h2>Where I Started</h2><p>I started my career as a warehouse helper in commercial refrigeration before becoming a Red Seal Refrigeration Mechanic. Working in the trades gave me an appreciation for hard work, practical problem-solving, and the people who keep our industry moving.</p><p>Those early years also gave me firsthand experience with the challenges, responsibilities, and pressures that come with working in construction.</p>
            </div>
          </article>

          <article className="chapter chapter--rtl reveal fade">
<div className="chapter__media">
  <img
    width={748}
    height={1123}
  className="ph-img"
    src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_640/v1761063637/liam/68ee810d5b386ba479b80e09_homepage_luwtfx.jpg"
    srcSet="
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_400/v1761063637/liam/68ee810d5b386ba479b80e09_homepage_luwtfx.jpg 400w,
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_640/v1761063637/liam/68ee810d5b386ba479b80e09_homepage_luwtfx.jpg 640w,
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_900/v1761063637/liam/68ee810d5b386ba479b80e09_homepage_luwtfx.jpg 900w
    "
    sizes="(max-width:700px) calc(100vw - 56px), 360px"
    alt=""
    loading="lazy"
    decoding="async"
  />
</div>
            <div className="chapter__content">
              <h2>Lessons Along the Way</h2><p>My career and personal life haven't always followed a straight path. I've experienced successes, setbacks, and plenty of lessons along the way.</p><p>Through those experiences, I've learned the importance of asking for help, taking responsibility, and being willing to make changes. They've also shaped how I approach challenges, work with people, and understand the pressures we all face in our professional and personal lives.</p>
            </div>
          </article>

          <article className="chapter reveal fade">
<div className="chapter__media">
  <img
    width={748}
    height={965}
  className="ph-img"
    src="https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_640/v1761063637/liam/68ee59cbcdffd92983de6047_4_Liam_nzuwny.jpg"
    srcSet="
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_400/v1761063637/liam/68ee59cbcdffd92983de6047_4_Liam_nzuwny.jpg 400w,
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_640/v1761063637/liam/68ee59cbcdffd92983de6047_4_Liam_nzuwny.jpg 640w,
      https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_900/v1761063637/liam/68ee59cbcdffd92983de6047_4_Liam_nzuwny.jpg 900w
    "
    sizes="(max-width:700px) calc(100vw - 56px), 360px"
    alt=""
    loading="lazy"
    decoding="async"
  />
</div>
            <div className="chapter__content">
              <h2>A Different Perspective</h2><p>Moving from the trades into project management and leadership gave me a different perspective on the construction industry. I've seen firsthand how the decisions we make as leaders affect not only the success of a business, but also the people working within it. I believe that building successful organizations and supporting the people behind them are equally important.</p><p>I believe we can do better at both.</p>

            </div>
          </article>
        </div>
      </section>

      {/* ===== QUOTE ===== */}
      <section className="liam__quote liam__quote--plain reveal up">
        <div className="container">
          <blockquote>“Success means more when the people behind it are doing well.”</blockquote>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <Contact personal />
      <Footer />
    </main>
  );
}
