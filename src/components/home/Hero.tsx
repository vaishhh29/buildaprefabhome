import heroImage from "../../assets/frondimage.avif";

export default function Hero() {
  return (
    <>
      {/* HERO IMAGE */}
      <section className="hero-section">
        <img
          src={heroImage}
          alt="Pre Fab Home Modular Home"
          className="hero-full-image"
        />
      </section>
    </>
  );
}
