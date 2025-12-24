import sun from "../../assets/sun.avif";
import wind from "../../assets/wind.avif";
import rain from "../../assets/rain.avif";
import snow from "../../assets/snow.avif";
import background from "../../assets/background.avif";
// import firstv from "../../assets/firstv.mp4";



const features = [
    "delivered complete – ready to use",
    "ultimate in zero maintenance construction",
    "50+ year economic lifespan",
    "stylish, contemporary & innovative design",
    "outstanding insulation for year-round thermal comfort",
    "sustainable & environmentally friendly build",
    "20 year warranty (Structure & Leakage due to rains)",
    "moveable/transportable structures",
    "can be legally classed as ‘temporary’ (depending on the model)",
    "fully recyclable at the end of its lifetime",
];


export default function CallbackForm() {
    return (
        <section className="callback-section">
            <div className="callback-container">

                {/* ===== FORM ===== */}
                <h2 className="callback-title">Request a call back!</h2>

                <form className="callback-form">
                    <div className="callback-row">
                        <div className="callback-field">
                            <label>Full Name *</label>
                            <div className="callback-input">
                                <input type="text" placeholder="Enter your first name" />
                            </div>
                        </div>

                        <div className="callback-field">
                            <label>Email *</label>
                            <div className="callback-input">
                                <input type="email" placeholder="Enter your email" />
                            </div>
                        </div>
                    </div>

                    <div className="callback-row">
                        <div className="callback-field">
                            <label>Phone *</label>
                            <div className="callback-input phone-input">
                                <span className="flag">🇮🇳</span>
                                <input type="tel" placeholder="Enter your phone number" />
                            </div>
                        </div>

                        <div className="callback-field">
                            <label>City *</label>
                            <div className="callback-input">
                                <input type="text" placeholder="Enter your city" />
                            </div>
                        </div>
                    </div>

                    <div className="callback-checkbox">
                        <input type="checkbox" id="consent" />
                        <label htmlFor="consent">
                            Yes, contact me as per my details mentioned above *
                        </label>
                    </div>

                    <button type="submit" className="callback-btn">Submit</button>
                </form>

                {/* ===== CONTENT ===== */}
                <div className="callback-content">

                    {/* 1️⃣ MAIN HEADING */}
                    <h2>
                        Stop Waiting Years for Construction. Build Your Dream in Just Weeks.
                    </h2>

                    {/* 2️⃣ SUB HEADING */}
                    <h3>
                        Prefab Modular Homes by Pre Fab Home — No Civil Work. No Delays. No Headache
                    </h3>

                    {/* 3️⃣ INTRO PARAGRAPH */}
                    <p>
                        Welcome to Pre Fab Home, the leading provider of luxury prefab modular homes in India.
                        Our modular prefab homes are crafted with precision and care, using premium materials
                        to ensure durability and elegance. Each home is custom-designed to meet your unique
                        preferences, offering a stylish, sustainable, and environmentally friendly living
                        experience. At Pre Fab Home, we pride ourselves on innovation and quality, redefining
                        modern living with state-of-the-art modular solutions. Explore our <u>1BHK</u>,{" "}
                        <u>2BHK</u>, <u>3&4BHK</u>, <u>Studios</u> and{" "}
                        <u>Single Room / Glamping Pods</u>.
                    </p>

                    {/* 4️⃣ ICONS ROW */}
                    <div className="weather-icons">
                        <img src={sun} alt="Sun Protection" />
                        <img src={wind} alt="Wind Resistance" />
                        <img src={rain} alt="Rain Protection" />
                        <img src={snow} alt="Snow Load" />
                    </div>

                    {/* 5️⃣ WEATHER TEXT */}
                    <p className="callback-note">
                        All our cottages / homes are protected against any weather conditions.
                        Our standard design can withstand heavy sun, winds up to 180 Km/h,
                        heavy rainfall and snow load up to 2 ft. The entire external surface
                        of any structure is well protected by weather proof membranes which
                        makes it durable for years. With regular maintenance, the design life
                        of our cottages / homes is 50+ years.
                    </p>

                    {/* 6️⃣ LUXURY NOTE */}
                    <p className="callback-note">
                        Please note, we are not manufacturers of low cost homes and specialise
                        in the luxury segment only. Our homes & cottages can be compared with
                        good quality European wooden cottages which are even more expensive
                        than us and have less durability than ours.
                    </p>

                </div> 
            </div>

            <div className="walkthrough-section">
                {/* LEFT – VIDEO */}
                <div className="walkthrough-video">
                    {/* <video
                        src={firstv} // 🔥 update path if needed
                        autoPlay
                        muted
                        loop 
                        playsInline
                    /> */} 
                </div>

                {/* RIGHT – TEXT */}
                <div className="walkthrough-text">
                    <h2>
                        Walk through of our <br />
                        <strong>2BHK A-Frame cottage</strong>
                    </h2>
                </div>
            </div>
            <div>
                <div className="feature-wrap">
                    <div className="feature-left">
                        {features.map((text, index) => (
                            <div className="feature-item" key={index}>
                                <span className="check-box">✓</span>
                                <p>{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
