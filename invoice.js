
import { PDFDocument, StandardFonts } from 'pdf-lib';

/**
 * Builds a PDF invoice for an order.
 * @param {Object} invoice
 * @returns {Promise<Uint8Array>}
 */
export async function buildInvoicePdf(invoice) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  let y = 780;

  page.drawText('Invoice', {
    x: 50,
    y: y,
    size: 20,
    font: font
  });
  y -= 30;

  page.drawText('Order: ' + invoice.orderNumber, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 20;

  page.drawText('Date: ' + invoice.orderDate, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 20;

  page.drawText('Status: ' + invoice.status, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 20;

  page.drawText('Customer: ' + invoice.customer.name, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 20;

  page.drawText('Phone: ' + invoice.customer.phone, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 20;

  page.drawText('Email: ' + invoice.customer.email, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 20;

  page.drawText('Address: ' + invoice.customer.address, {
    x: 50, y: y, size: 12, font: font
  });
  y -= 30;

  page.drawText('Ordered Services:', {
    x: 50, y: y, size: 14, font: font
  });
  y -= 25;

  for (const line of invoice.lines) {
    page.drawText(
      line.description +
      '  x' + line.quantity +
      '  @ ' + line.unitPrice +
      '  = ' + line.lineTotal,
      {
        x: 50,
        y: y,
        size: 12,
        font: font
      }
    );
    y -= 20;
  }

  y -= 15;

  page.drawText('Total: QAR ' + invoice.total, {
    x: 50,
    y: y,
    size: 14,
    font: font
  });

  return await pdfDoc.save();
}
