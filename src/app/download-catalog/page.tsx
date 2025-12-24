import React, { useEffect } from 'react';
// Import the PDF from your assets folder
import catalogPDF from "../../assets/Loom Crafts Modular Homes & Cottages (2025).pdf";

export default function DownloadCatalogPage() {
  useEffect(() => {
    // This opens the PDF in a new tab automatically when the page loads
    window.open(catalogPDF, "_blank", "noreferrer");
    
    // Optional: If you want to redirect the user back to the home page 
    // after the download starts, you could use a navigate hook here.
  }, []);

  return (
    <main style={{ padding: "100px", textAlign: "center" }}>
      <h1>Download Catalog</h1>
      <p>Your download should start automatically.</p>
      <p>
        If it didn't start,{" "}
        <a href={catalogPDF} target="_blank" rel="noreferrer" style={{ color: "brown", textDecoration: "underline" }}>
          click here to open the PDF.
        </a>
      </p>
    </main>
  );
}