import { useParams } from "react-router-dom";
import { useState } from "react";
import { designs } from "../../data/designsData";
import "./product.css";

export default function ProductPage() {
  const { slug } = useParams() as { slug?: string };

  if (!slug) return <h2>Invalid product</h2>;

  const product = designs.find(d => d.slug === slug);
  if (!product) return <h2>Product not found</h2>;

  // ✅ Gallery controls ONLY this image
  const [previewImage, setPreviewImage] = useState(
    product.gallery?.images[0]
  );

  return (
    <>
      <section className="product-page">

        {/* ✅ HERO IMAGE (NEVER CHANGES) */}
        <div
          className="product-hero"
          style={{ backgroundImage: `url(${product.image})` }}
        >
          <div className="product-hero-overlay" />
          <h1 className="product-title">{product.title}</h1>
        </div>

        {/* META */}
        <div className="product-meta">
          <span>{product.title}</span>
          <span>
            Total Built-up Area: {product.meta.builtUpArea} | Production Time:{" "}
            {product.meta.productionTime}
          </span>
        </div>

        {/* DESCRIPTION */}
        <div className="product-description">
          {product.description.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        {/* ✅ PREVIEW IMAGE (CIRCLED AREA) */}
        {previewImage && (
          <div className="product-preview">
            <img src={previewImage} alt="Preview" />
          </div>
        )}

        {/* ✅ THUMBNAIL GALLERY (CHANGES PREVIEW ONLY) */}
        {product.gallery && (
          <div className="product-gallery">
            {product.gallery.images.map((img, index) => (
              <img
                key={index}
                src={img}
                className={`gallery-thumb ${previewImage === img ? "active" : ""
                  }`}
                onClick={() => setPreviewImage(img)}
              />
            ))}
          </div>
        )}
      </section>
      <section className="contact-cta">
        <h2 className="cta-title">
          Like this design? Tell us your requirements →
        </h2>

        <p className="cta-subtitle">
          We do projects all over the country, contact us today for more information
        </p>

        <div className="cta-contact">
          <p>
            Call / Whatsapp: <a href="tel:+918448440556">+91 84484 40556</a>
          </p>
          <p>
            Email: <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
          </p>
        </div>

        <div className="cta-b2b">
          <p className="cta-label">B2B / Architects / Designers / Projects:</p>

          <p>
            Mr Rahul Jindal:
            <a href="tel:+919871122239"> +91 98711 22239</a> |
            <a href="mailto:rahul@loomcrafts.com"> rahul@loomcrafts.com</a>
          </p>

          <p>
            Ms Parul Jindal:
            <a href="tel:+919920386064"> +91 99203 86064</a> |
            <a href="mailto:parul@loomcrafts.com"> parul@loomcrafts.com</a>
          </p>
        </div>

        <div className="cta-address">
          <p className="cta-label">Head office & Manufacturing unit:</p>
          <p>
            A-7/98 South Side GT Road Industrial Area, Ghaziabad – 201009, UP, India
          </p>
        </div>

        <div className="cta-divider" />
      </section>
    </>
  );
}
