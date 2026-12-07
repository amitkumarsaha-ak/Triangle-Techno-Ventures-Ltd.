import { jsPDF } from "jspdf";
import { ProductItem, PRODUCT_CATEGORIES } from "@/data/products";
import { SITE_INFO } from "@/data/site";

export function downloadProductDatasheet(product: ProductItem) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const category = PRODUCT_CATEGORIES.find((c) => c.id === product.categoryId);

  // Top red brand bar
  doc.setFillColor(217, 4, 41); // #D90429
  doc.rect(0, 0, 210, 18, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("TRIANGLE TECHNO VENTURES LTD.", 14, 11);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("TECHNICAL PRODUCT DATASHEET", 196, 11, { align: "right" });

  // SKU & Category
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(9);
  doc.text(`SKU: ${product.sku}   |   Category: ${category?.name.en ?? product.categoryId}`, 14, 28);

  // Product Name
  doc.setTextColor(17, 19, 23);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  const titleLines = doc.splitTextToSize(product.name.en, 182);
  doc.text(titleLines, 14, 38);

  let y = 38 + titleLines.length * 8;

  // Standards badges
  doc.setFillColor(255, 240, 242);
  doc.setDrawColor(217, 4, 41);
  doc.roundedRect(14, y, 182, 10, 2, 2, "FD");
  doc.setTextColor(168, 0, 29);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(`Standards & Approvals: ${product.standards.join("  •  ")}`, 18, y + 6.5);
  y += 18;

  // Description
  doc.setTextColor(17, 19, 23);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Overview & Application", 14, y);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  const descLines = doc.splitTextToSize(product.description.en, 182);
  doc.text(descLines, 14, y);
  y += descLines.length * 5.5 + 10;

  // Specifications Table
  doc.setTextColor(17, 19, 23);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Key Technical Specifications", 14, y);
  y += 5;

  product.specs.forEach((spec, idx) => {
    const rowY = y + idx * 10;
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(14, rowY, 182, 10, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(spec.label, 18, rowY + 6.5);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    doc.text(spec.value, 90, rowY + 6.5);
  });

  y += product.specs.length * 10 + 14;

  // Note
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, y, 182, 22, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(17, 19, 23);
  doc.text("B2B Supply & Engineering Note", 18, y + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    "Full manufacturer test certificates, UL/FM listing documents, and hydraulic/BOQ sizing are provided upon formal RFQ.",
    18,
    y + 13.5,
    { maxWidth: 174 }
  );

  // Footer
  doc.setDrawColor(217, 4, 41);
  doc.setLineWidth(0.5);
  doc.line(14, 272, 196, 272);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(17, 19, 23);
  doc.text("Triangle Techno Ventures Ltd.", 14, 278);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(71, 85, 105);
  doc.text(`Head Office: ${SITE_INFO.headOffice.en}`, 14, 283);
  doc.text(`Phone: ${SITE_INFO.phone}  |  Email: ${SITE_INFO.email}`, 14, 288);

  doc.save(`${product.sku}-${product.id}-datasheet.pdf`);
}
