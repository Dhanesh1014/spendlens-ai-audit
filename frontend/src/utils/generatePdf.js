import jsPDF from "jspdf";

export const generatePdf = (report) => {

  const doc = new jsPDF();

  doc.setFontSize(28);

  doc.text(
    "AI Spend Audit Report",
    20,
    30
  );

  doc.setFontSize(18);

  doc.text(
    `Monthly Savings: $${report.results.total_savings}`,
    20,
    50
  );

  doc.text(
    `Annual Savings: $${(
      report.results.total_savings * 12
    ).toFixed(0)}`,
    20,
    65
  );

  doc.setFontSize(14);

  doc.text(
    "AI Summary:",
    20,
    90
  );

  const summaryLines =
    doc.splitTextToSize(
      report.results.summary,
      170
    );

  doc.text(
    summaryLines,
    20,
    100
  );

  let yPosition = 140;

  doc.setFontSize(16);

  doc.text(
    "Recommendations",
    20,
    yPosition
  );

  yPosition += 15;

  report.results.recommendations.forEach(
    (item) => {

      doc.setFontSize(13);

      doc.text(
        `${item.tool}: ${item.message}`,
        20,
        yPosition
      );

      yPosition += 10;

      doc.text(
        `Savings: $${item.savings}`,
        30,
        yPosition
      );

      yPosition += 20;
    }
  );

  doc.save("audit-report.pdf");
};