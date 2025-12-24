import "./page.css";
import { useState } from "react";
import bathroom from "../bathroom-pods/assets/bathroom.jpeg";
import beneifts from "../bathroom-pods/assets/benefits.avif";
import experience  from "../bathroom-pods/assets/esxperience.avif";
import portfolio from "../bathroom-pods/assets/portfolio.avif";
import preefab from "../bathroom-pods/assets/prefabrication.avif";
import bathroom1 from "../bathroom-pods/assets/bathroom1.avif";
import m1 from "../bathroom-pods/assets/man1.jpg";
import m2 from "../bathroom-pods/assets/man2.jpg";
import m3 from "../bathroom-pods/assets/man3.jpg";
import prefab from "../bathroom-pods/assets/bathroom2.avif";
import benefits from "../bathroom-pods/assets/benefits1.avif";
import scheduleIcon from "../bathroom-pods/assets/accel.avif";
import qualityIcon from "../bathroom-pods/assets/quality1.avif";
import collaborationIcon from "../bathroom-pods/assets/collab.avif";
import costIcon from "../bathroom-pods/assets/costcert.avif";
import efficiencyIcon from "../bathroom-pods/assets/eff.avif";
import predictabilityIcon from "../bathroom-pods/assets/pred.avif";
import workforceIcon from "../bathroom-pods/assets/effwork.avif";
import loom from "../bathroom-pods/assets/loomexp.avif";
import aboutproc from "../bathroom-pods/assets/aboutproc.avif";
import video from "../bathroom-pods/video/file.mp4";
import ans from "../bathroom-pods/assets/ans.avif";
import aboutus from "../bathroom-pods/assets/aboutus.avif";
import bath from "../bathroom-pods/assets/bathroom.avif";
import bath1 from "../bathroom-pods/assets/bath1.avif";
import bath2 from "../bathroom-pods/assets/bath2.jpg";
import bath3 from "../bathroom-pods/assets/bath3.jpg";
import bath4 from "../bathroom-pods/assets/bath4.jpg";
import bath5 from "../bathroom-pods/assets/bath5.jpg";
import bath6 from "../bathroom-pods/assets/bath6.jpg";
export default function BathroomPodsPage() {

   const images = [m1, m2, m3];
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((index - 1 + images.length) % images.length);
  const next = () =>
    setIndex((index + 1) % images.length);
  
  return (
    <main>
      <section className="hero">
        {/* IMAGE LAYER */}
        <img
          src={bathroom}
          alt="Modular Prefab Bathroom Pods"
          className="hero-image"
        />

        {/* TEXT LAYER */}
        <div className="hero-text">
          <h1>
            modular prefab
            <br />
            bathroom pods
          </h1>
        </div>
      </section>
      <section className="features">
  <div className="features-grid">

    <div className="feature-card">
      <img src={beneifts} alt="Support" />
      <h3>WE’RE THERE FOR YOU.</h3>
      <p>
        Reduce your worries about safety, quality,
        schedule optimization, and cost.
      </p>
      <a href="#benefits" className="feature-link">
        SEE THE BENEFITS
      </a>
    </div>

    <div className="feature-card">
      <img src={experience} alt="Innovation" />
      <h3>WAY BEYOND THE BOX.</h3>
      <p>
        Forgo off-the-shelf prefabricated bathroom
        solutions in favor of techniques that lead to
        practical, beautiful spaces.
      </p>
      <a href="#experience" className="feature-link">
        SEE OUR EXPERIENCE
      </a>
    </div>

    <div className="feature-card">
      <img src={portfolio} alt="Quality" />
      <h3>QUALITY, NOT COMPROMISE.</h3>
      <p>
        Ensure the aesthetics and craftsmanship you
        require in prefab construction are met
        without compromise.
      </p>
      <a href="#portfolio" className="feature-link">
        SEE OUR PORTFOLIO
      </a>
    </div>

  </div>
</section>
<section className="text-section">
  <div className="text-container">
    <p>
      Loom Crafts modular bathrooms solve many of the challenges found
      in traditional construction.
    </p>

    <p>
      Loom Crafts is a modular bathroom construction manufacturing
      company that creates project-specific prefab bathroom units for
      hospitality, healthcare, and housing clients throughout India.
    </p>

    <p>
      Our prefab bathroom PODs are top quality, reliable solutions that
      help accelerate timelines for construction projects. Our process
      for crafting high quality, modular bathroom PODs enables us to
      engineer out issues up front. So, when you incorporate Loom Crafts
      prefab bathrooms into your project, you get certainty about cost
      and the look and feel you want for your prefabricated bathrooms,
      guaranteed.
    </p>

    <p>
      We collaborate to ensure the success of every prefab bathroom
      project.
    </p>

    <p>
      Our team of construction manufacturing experts works closely with
      architects, property owners, and construction managers from first
      engagement to post-installation of prefab bathrooms. Through
      these partnerships, we develop winning projects.
    </p>

    <p>
      People often look to modular construction to solve problems. We
      hope you will, too.
    </p>

    <p>
      We start with a free, full service project evaluation for your
      prefab bathroom PODs that determines how our modular bathrooms can
      fit into your project.
    </p>
  </div>
</section>
<section className="banner">
  <img
    src={preefab}
    alt="Prefabrication"
    className="banner-image"
  />

  <div className="banner-text">
    PREFABRICATION
  </div>
</section>
<section className="prefab-section">
  <div className="prefab-content">
    <h2>
      PREFAB BATHROOMS ARE
      <br />
      PROJECT-SPECIFIC UNITS
      <br />
      BUILT IN A QUALITY FOCUSED
      <br />
      FACILITY.
    </h2>

    <p>
      A prefabricated interior building component (such as a bathroom
      POD, kitchenette, or wall panel) is a project-specific manufactured
      unit built in a factory. They are engineered and assembled to the
      design and specifications of the project team. At Loom Crafts, we
      specialize in prebuilt bathroom modules within a controlled,
      quality-focused facility. Each prefab unit is carefully crafted
      and equipped with fixtures, finishes, mechanical, electrical,
      plumbing (MEP) and other wiring and piping—ready to be installed
      in your healthcare, housing, or hospitality project.
    </p>
  </div>

  <div className="prefab-image">
    <img src={bathroom1} alt="Prefab Bathroom Cutaway" />
  </div>
</section>
    <section className="manufacturing">
      {/* LEFT */}
      <div className="manufacturing-left">
        <a href="#benefits" className="benefits-btn">
          SEE THE BENEFITS
        </a>

        <h2 className="manufacturing-title">MANUFACTURING</h2>

        <div className="gallery">
          <img src={images[index]} alt="Manufacturing" />

          <button className="arrow left" onClick={prev}>
            ‹
          </button>
          <button className="arrow right" onClick={next}>
            ›
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="manufacturing-right">
        <img src={prefab} alt="Prefab Bathroom" />
      </div>
    </section>
    <section id="benefits" className="benefits-section">
  {/* TOP IMAGE BANNER */}
  <div className="benefits-hero">
    <img
      src={benefits}
      alt="Manufacturing Benefits"
    />
    <h1>BENEFITS</h1>
  </div>

  {/* CONTENT */}
  <div className="benefits-content">
    <h2>
      LOOM CRAFTS MODULAR CONSTRUCTION MANUFACTURING REDUCES YOUR
      WORRIES ABOUT SAFETY, QUALITY, SCHEDULE OPTIMIZATION, AND COST.
    </h2>

    <p>
      You have plenty of things to worry about. People issues, timing
      issues, budget issues. And you’ve probably adapted to handle the
      stress. But if there were an easy way to remove some of those
      worries through prefabrication, you’d be interested, right?
    </p>
  </div>
</section>

    <section className="advantages-section">
      <h2 className="advantages-title">
        LOOM CRAFTS CONSTRUCTION MANUFACTURING OFFERS NUMEROUS ADVANTAGES.
      </h2>

      <div className="advantages-grid">
        {/* LEFT COLUMN */}
        <div className="advantages-column">
          <div className="advantage">
            <div className="icon gray">
              <img src={scheduleIcon} alt="Accelerated Schedule" />
            </div>
            <div>
              <h3>ACCELERATED SCHEDULE</h3>
              <h4>The Time Value of Money.</h4>
              <p>
                Early stream to revenue is a significant value of modular
                prefabrication. Our construction manufacturing operation
                occurs concurrently with your onsite construction,
                collapsing schedules and accelerating occupancy.
              </p>
            </div>
          </div>

          <div className="advantage">
            <div className="icon blue">
              <img src={qualityIcon} alt="Quality" />
            </div>
            <div>
              <h3>QUALITY</h3>
              <h4>First Time Right.</h4>
              <p>
                Our shop motto is “Do it once.” We implement control
                measures to ensure every detail is right the first time.
              </p>
            </div>
          </div>

          <div className="advantage">
            <div className="icon yellow">
              <img src={collaborationIcon} alt="Collaboration" />
            </div>
            <div>
              <h3>COLLABORATION</h3>
              <h4>Partner with an Experienced Team.</h4>
              <p>
                We work closely with architects, owners, and construction
                managers from first engagement to final installation.
              </p>
            </div>
          </div>

          <div className="advantage">
            <div className="icon orange">
              <img src={costIcon} alt="Cost Certainty" />
            </div>
            <div>
              <h3>COST CERTAINTY</h3>
              <h4>Price with Confidence.</h4>
              <p>
                Deep upfront planning allows accurate pricing and reduces
                contingencies.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="advantages-column">
          <div className="advantage">
            <div className="icon orange">
              <img src={efficiencyIcon} alt="Efficiency" />
            </div>
            <div>
              <h3>EFFICIENCY</h3>
              <h4>Lean to LEED.</h4>
              <p>
                Highly engineered manufacturing minimizes waste and
                improves environmental performance.
              </p>
            </div>
          </div>

          <div className="advantage">
            <div className="icon blue">
              <img src={predictabilityIcon} alt="Predictability" />
            </div>
            <div>
              <h3>PREDICTABILITY</h3>
              <h4>Consistent Quality and Set Schedule.</h4>
              <p>
                Repeatable processes ensure consistent results across
                every project.
              </p>
            </div>
          </div>

          <div className="advantage">
            <div className="icon gray">
              <img src={workforceIcon} alt="Workforce Management" />
            </div>
            <div>
              <h3>EFFICIENT WORKFORCE MANAGEMENT</h3>
              <h4>Single Point of Contact.</h4>
              <p>
                One coordinated manufacturing partner reduces job-site
                complexity and accelerates delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="experience" className="experience-banner">
  <img
    src={loom}
    alt="The Loom Crafts Experience"
    className="experience-image"
  />

  <div className="experience-text">
    <h1>
      THE LOOM CRAFTS
      <br />
      EXPERIENCE
    </h1>
  </div>
</section>
<section className="experience-values">
  <div className="values-grid">

    <div className="value-item">
      <h3>
        WE<br />
        ARE<br />
        TRANSPARENT.
      </h3>
      <p>
        We are up front about our pricing and design. If an issue arises,
        we recommend a solution. We are invested in a long-term
        partnership, and that only happens when we recommend solutions
        that are in your best interests.
      </p>
    </div>

    <div className="value-item">
      <h3>
        WE WORK<br />
        COLLABORATIVELY<br />
        WITH OUR CLIENTS.
      </h3>
      <p>
        As prefabricated bathroom manufacturers, we partner with
        architects, owners, and construction managers to add value to
        each project. We provide insight-based recommendations and let
        you decide what’s best for your timeline, budget, and brand. We
        have found that enabling our clients to have control over the
        prefab pod process is the best way to ensure that our solutions
        eliminate your worries about safety, quality, schedule
        optimization, and cost.
      </p>
    </div>

    <div className="value-item">
      <h3>
        WE EMBRACE THE<br />
        CHALLENGES OF<br />
        ALL PROJECTS.
      </h3>
      <p>
        For us, a challenging element is an opportunity to unleash the
        creativity of our diverse team so they can develop something
        new. They consistently find elegant solutions that fully capture
        the design intent of each project. And, those new solutions
        ultimately expand our options for future modular bathroom
        projects.
      </p>
    </div>

    <div className="value-item">
      <h3>
        WE<br />
        CLEAR<br />
        THE PATH.
      </h3>
      <p>
        With Loom Crafts as your construction manufacturer, you
        eliminate the congestion and cost of engaging multiple trades to
        construct and install a bathroom at the construction project
        site. Relying on a single source saves construction managers,
        owners, and architects time and money.
      </p>
    </div>

  </div>
</section>
 <section className="process-highlight">
      <div className="process-inner">

        {/* ICON */}
        <div className="process-icon">
          <img src={aboutproc} alt="Process Icon" />
        </div>

        {/* CONTENT */}
        <div className="process-content">
          <h2>
            LOOM CRAFTS PREFABRICATED PODS CHANGE EXPECTATIONS.
          </h2>

          <p>
            Some construction companies will tell you that they can’t
            improve quality without lengthening your schedule. Loom
            Crafts prefab does the opposite—it speeds completion while
            providing a higher quality product. Our prefabricated
            bathroom process actually changes the shape of construction
            projects—improving project completion, establishing
            predictability, increasing efficiency, and reducing onsite
            waste.
          </p>

          <a href="/process" className="process-link">
            ABOUT OUR PROCESS
          </a>
        </div>

      </div>
    </section>
    <section className="process-video-section">
  <video
    className="process-video"
    autoPlay
    muted
    loop
    playsInline
  >
    <source src={video} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  <div className="process-overlay">
    <h1>our process</h1>
  </div>
</section>
<section className="process-statement">
  <h2>
    AT LOOM CRAFTS, EVERY STEP MUST BE RIGHT.
  </h2>

  <p>
    We eschew off-the-shelf solutions in favor of techniques that lead
    to practical, beautiful prefab spaces.
    <br />
    We tailor our modular assembly process to suit each job, and ensure
    the right fit, every time.
  </p>
</section>
<section className="process-step">
  {/* LEFT PANEL */}
  <div className="step-left">
    <span className="step-number">1</span>
    <div className="step-label">
      <p>STEP 1:</p>
      <h3>ENGAGE</h3>
    </div>
  </div>

  {/* RIGHT PANEL */}
  <div className="step-right">
    <h4>PRE-PROJECT CONSULTATION</h4>
    <p>
      We perform a feasibility assessment for every project to determine
      if it can benefit from construction manufacturing. A full-service
      prefabrication project evaluation is an opportunity to learn and
      understand, both for you and for us. There’s no obligation to
      commit to a contract.
    </p>

    <p>
      The prefabrication of bathrooms is best suited for healthcare,
      housing, and hospitality projects. Every project is different, so
      we dig deeply into the details of your project to thoroughly
      understand it. We look at the quantity of units, the variety, and
      your schedule. This process enables us to give you an estimate
      that provides cost certainty.
    </p>

    <h4>MODULAR PLANNING</h4>
    <p>
      Loom Crafts cross-functional team works as a strategic partner to
      help shape the project and integrate project-specific design
      components. We look at the systems and parts inside and outside of
      each modular bathroom unit to identify potential conflict—and we
      engineer them out. We set realistic expectations. Ultimately, our
      goal is for the design of each prefabricated unit to exceed your
      expectations for budget, time, and quality. We work hard to ensure
      that the aesthetics of the brand and the quality of craftsmanship
      you require are met without compromise.
    </p>
  </div>
</section>
<section className="process-step step-2">
  {/* LEFT PANEL */}
  <div className="step-left blue">
    <span className="step-number">2</span>
    <div className="step-label">
      <p>STEP 2:</p>
      <h3>ENGINEER</h3>
    </div>
  </div>

  {/* RIGHT PANEL */}
  <div className="step-right coral">
    <h4>
      MAKING THE COMPLEX SIMPLE IN A LARGE-SCALE BUILDING PROJECT? NO
      SWEAT.
    </h4>

    <p>
      You might think that this phase is about 3-D modeling and design
      selections. And technically, it is. But it is also about
      establishing communication and setting a pace that works for
      everyone on the team.
    </p>

    <p>
      Design control remains always in the architect’s hands. Our
      engineering team integrates with your design team to transform
      your design into prefab bathroom products of higher quality than
      traditional stick-built construction. We also meet with team
      members to coordinate work and submit material plans to the
      architect. Through our fully integrated 3-D process we can
      coordinate environmental systems, fixtures, and finishes, and you
      can envision the final product before assembly.
    </p>

    <p>
      Finally, we develop a project-specific mock-up (a prefabricated
      bathroom POD) that enables owners and architects to see the
      products, finishes, and color selections exactly as the end user
      would—reducing unanticipated change orders later. When our
      clients are happy, we start building.
    </p>
  </div>
</section>
<section className="process-step step-3">
  {/* LEFT PANEL */}
  <div className="step-left coral">
    <span className="step-number">3</span>
    <div className="step-label">
      <p>STEP 3:</p>
      <h3>EXECUTE</h3>
    </div>
  </div>

  {/* RIGHT PANEL */}
  <div className="step-right blue">
    <h4>
      WE TAILOR OUR PREFABRICATED PROCESS TO THE UNIQUE SPECIFICATION OF
      EACH JOB.
    </h4>

    <p>
      Our lean manufacturing process makes the most of your valuable
      time and resources, and ensures that every unit is built right and
      installed correctly every time.
    </p>

    <h4>BUILD</h4>
    <p>
      This phase is focused on fulfilling the vision for the project. We
      build each prefabricated bathroom unit to ensure that the intended
      design and customer experience are fulfilled.
    </p>

    <p>
      Before we begin assembly, we develop two and three-dimensional
      jigs to ensure that every part of every manufactured unit fits
      perfectly. Efficient, assembly-line style construction ensures
      accuracy, precision, consistency, and speed. We weld our studs,
      use epoxy grouts, and weld watertight membranes to meet
      expectations. We, and our third-party affiliates, inspect every
      modular bathroom POD to ensure the highest quality, according to
      the prefab project specifications.
    </p>

    <h4>INSTALL</h4>
    <p>
      Our upfront schedule results in on-time, every-time installation.
      Each bathroom POD is shrink-wrapped for watertight transport,
      lifted into place, set in its final location, and secured to the
      building superstructure. The POD becomes part of the building and
      is field inspected through to building completion.
    </p>

    <p>
      To ensure precise installation, we provide guidance, proprietary
      equipment, and anything else you need. Although installation is
      the final step in the process, it’s not the end of our
      partnership. We remain available to all our clients.
    </p>
  </div>
</section>
<section className="answers-section">
  {/* IMAGE BANNER */}
  <div className="answers-hero">
    <img
      src={ans}
      alt="Answers"
      className="answers-image"
    />
    <h1>ANSWERS</h1>
  </div>

  {/* TEXT CONTENT */}
  <div className="answers-content">
    <h2>AT LOOM CRAFTS, EVERY STEP MUST BE RIGHT.</h2>

    <p>
      We eschew off-the-shelf solutions in favor of techniques that lead
      to practical, beautiful prefab spaces.
      <br />
      We tailor our modular assembly process to suit each job, and ensure
      the right fit, every time.
    </p>
  </div>
</section>
<section className="faq-static">
  <div className="faq-static-inner">

    <h3>What is the difference between prefabrication and modular construction?</h3>
    <p>
      These terms are often used interchangeably. Prefabricated units are
      developed for a particular project and approved through the
      traditional construction permitting processes. Modular
      construction is generally of a predetermined design and certified
      as a manufactured product.
    </p>
    <p>
      Loom Crafts offers construction manufacturing of prefabricated
      building components—an engineered process for creating
      prefabricated units that is led by a multi-disciplinary team and
      ensures predictability in cost, timing, and quality.
    </p>

    <h3>What type of projects can use modular bathroom or kitchenette PODs?</h3>
    <p>
      Any project that has repeatable elements can use PODs. Proven
      markets include hospitality, healthcare, and housing, such as
      senior, student, and multi-family communities.
    </p>

    <h3>What is included in a prefabricated bathroom POD?</h3>
    <p>
      PODs vary from project to project. Typical units include ceiling,
      wall and floor framing, interior drywall, mechanical, plumbing,
      and electrical rough-in; finishes such as paint, tile, doors, and
      hardware; as well as casework, fixtures, mirrors, and other
      permanently mounted accessories.
    </p>

    <h3>Is there a standard specification for PODs?</h3>
    <p>
      Loom Crafts has full-service design capabilities and can provide
      sample specifications, as well as assistance in customizing these
      to your project requirements.
    </p>

  </div>
</section>
<section className="faq-statics">
  <div className="faq-static-inner">

    <h3>When should we engage Loom Crafts?</h3>
    <p>
      To minimize re-design and maximize project performance, we
      recommend getting involved at the 50% Design Development phase or
      sooner. Although Loom Crafts has successfully engaged with and
      delivered against timelines and project needs beyond this point in
      the project timeline.
    </p>

    <h3>What design issues should I know when considering PODs?</h3>
    <p>
      PODs are limited in size to standard shipping dimensions and
      floor-to-structure clearances of on-site construction. Delivery
      and placement costs may increase with over-sized components.
    </p>

    <h3>
      Do I need to recess my concrete slab to accept prefab bathrooms?
    </h3>
    <p>
      Healthcare, senior living, and high-end hospitality projects are
      often designed with a sloped floor system to a floor drain. These
      types of PODs typically require a recessed structural slab. Loom
      Crafts has a low-profile structural floor system that can be
      utilized on projects that cannot accommodate a structural slab
      recess. Either system meets requirements for universal
      accessibility.
    </p>

    <h3>How do you prevent damage during shipping?</h3>
    <p>
      Loom Crafts PODs are engineered solutions. Our R&amp;D efforts have
      developed assembly and shipping techniques that ensure delivery of
      a quality product (e.g. shrink wrap, welded connections, etc.).
    </p>

    <h3>
      How does the quality of prefabrication compare to stick-built?
    </h3>
    <p>
      Our design integration and lean manufacturing techniques ensure
      quality tolerances are repeatable in every unit. This process
      cannot be replicated in stick-built construction.
    </p>

  </div>
</section>
<section className="faq-statics">
  <div className="faq-static-inner">

    <h3>Who performs the POD installation?</h3>
    <p>
      POD installation can be performed in many ways, but all methods
      are straightforward, repeatable, and can be performed by a
      contractor chosen by the Construction Manager. Loom Crafts will
      provide a factory representative to educate and train the
      installation crew and perform installation quality reviews.
    </p>

    <h3>Who does the testing and inspections of your units?</h3>
    <p>
      Loom Crafts’ approach is to ship a complete, fully tested unit to
      your project. If your state has a modular or off-site inspection
      program, we will work with the project team and the state to
      coordinate all testing and inspections.
    </p>

  </div>
</section>
<section className="about-banner">
  <img
    src={aboutus}
    alt="About Us"
    className="about-banner-image"
  />

  <div className="about-banner-text">
    <h1>ABOUT US</h1>
  </div>
</section>
<section id="portfolio" className="about-intro">
  <h2>
    WE LIVE OUR LIVES IN THE 21ST CENTURY,
    <br />
    AS LONG AS WE ARE NOT IN CONSTRUCTION.
  </h2>

  <h3>WHAT IF THERE WAS A BETTER WAY?</h3>

  <p className="about-text">
    We are a modular construction manufacturing company that creates
    custom, prefabricated bathroom units for hospitality, healthcare,
    and housing clients throughout India and beyond. As a team of
    engineers, designers, and builders, we strive to consistently
    deliver quality design, superior construction, and absolute
    project success.
  </p>

  <p className="about-text muted">
    So what if there was a better way? Questions like these drive
    everything we do.
  </p>
</section>
<section className="beliefs-section">
  <div className="beliefs-grid">
    <div className="belief">
      <h4>WE BELIEVE IN RELATIONSHIPS AS STRONG AS OUR PRODUCT.</h4>
      <p>
        Perhaps you’ve heard it said that you should focus on the
        marriage more than the wedding day. We’ve adapted that
        philosophy to our prefab bathroom approach. This process is a
        journey, and we want to get it right. So, we strive for
        accountability, great communication, and active problem solving
        throughout the process, so that our clients have a positive
        experience. After all, prefabrication can only flourish if
        people have a good experience with it.
      </p>
    </div>

    <div className="belief">
      <h4>WE BELIEVE IN TRANSPARENCY.</h4>
      <p>
        People often look to modular bathroom construction to solve
        problems. If we see a potential issue, we address it. Our
        process enables us to engineer out issues up front. We are
        always forthcoming about pricing and schedules. Ultimately, we
        want you to believe that prefab is an efficient and effective
        solution to many issues found in traditional construction. We
        hope that you choose to work with us. And if you don’t, we hope
        that you’ll continue to consider prefabrication for future
        projects.
      </p>
    </div>

    <div className="belief">
      <h4>
        WE BELIEVE THAT EVERY PREFAB PROJECT IS A UNIQUE LEARNING
        OPPORTUNITY.
      </h4>
      <p>
        No two projects are the same, and we like it that way.
        Continually looking for better ways to design and build, and
        creating solutions for incredible challenges keeps us sharp,
        helping us to continually shatter expectations of what
        construction manufacturing can be. We aim to set new standards
        and help architects, engineers, construction managers, and
        building owners not only see—but reap—the value of construction
        manufacturing.
      </p>
    </div>

    <div className="belief">
      <h4>
        WE BELIEVE EVERY STEP IN OUR PREFAB PROCESS MUST BE DONE RIGHT.
      </h4>
      <p>
        Our goal is to be the best total solution in the prefabrication
        bathroom industry, so we pay attention to every single detail
        of every single project, knowing that success hinges on our
        ability to deliver at each step. Because we hold ourselves to
        the highest standards, we consistently exceed customer
        expectations.
      </p>
    </div>
  </div>
</section>
<section className="gallery-hero">
  <img
    src={bath}   // replace with your image path
    alt="Bathroom Gallery"
    className="gallery-hero-img"
  />

  <div className="gallery-hero-overlay">
    <h1>GALLERY</h1>
  </div>
</section>
<section className="gallery-collage">
  <div className="gallery-grid">
    <img src={bath1} alt="Bathroom 1" />
    <img src={bath2} alt="Bathroom 2" />
    <img src={bath3} alt="Bathroom 3" />
    <img src={bath4} alt="Bathroom 4" />
    <img src={bath5} alt="Bathroom 5" />
    <img src={bath6} alt="Bathroom 6" />
  </div>
</section>
<section className="contact-section">
  <h1 className="contact-title">
    CONTACT<br />US
  </h1>

  <p className="contact-subtitle">
    We do projects all over the country, contact us today for more information
  </p>

  <p className="contact-line">
    Call / Whatsapp:
    <a href="tel:+918448440556"> +91 84484 40556</a>
    {" "} | Email:
    <a href="mailto:info@loomcrafts.com"> info@loomcrafts.com</a>
  </p>

  <div className="contact-block">
    <p className="contact-heading">
      B2B / Architects / Designers / Projects:
    </p>

    <p>
      Mr Rahul Jindal:
      <a href="tel:+919871122239"> +91 98711 22239</a>
      {" | "}
      <a href="mailto:rahul@loomcrafts.com">rahul@loomcrafts.com</a>
    </p>

    <p>
      Ms Parul Jindal:
      <a href="tel:+919920386064"> +91 99203 86064</a>
      {" | "}
      <a href="mailto:parul@loomcrafts.com">parul@loomcrafts.com</a>
    </p>
  </div>

  <div className="contact-address">
    <p className="contact-heading">Head office & Manufacturing unit:</p>
    <p>
      A-7/98 South Side GT Road Industrial Area,<br />
      Ghaziabad-201009, UP, India
    </p>
  </div>
</section>





    </main>
  );
}
