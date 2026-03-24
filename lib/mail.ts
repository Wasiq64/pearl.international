import nodemailer from "nodemailer";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ADMIN_EMAIL } = process.env;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT) || 587,
  secure: Number(SMTP_PORT) === 465, // true for 465, false for other ports
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    const info = await transporter.sendMail({
      from: `"Pearl International" <${SMTP_USER}>`,
      to,
      subject,
      html,
    });
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

export const sendOrderNotificationEmails = async (orderData: any) => {
  const customerEmailHtml = `
    <h1>Order Confirmation</h1>
    <p>Thank you for your order, ${orderData.customerName}!</p>
    <p>Total amount: <strong>Rs. ${orderData.totalAmount}</strong></p>
    <p>We'll notify you once it's shipped.</p>
  `;

  const adminEmailHtml = `
    <h1>New Order Received</h1>
    <p>A new order has been placed by ${orderData.customerName}.</p>
    <p>Total amount: <strong>Rs. ${orderData.totalAmount}</strong></p>
    <p>Email: ${orderData.email}</p>
    <p>Phone: ${orderData.phone}</p>
  `;

  // Send to customer
  await sendEmail(orderData.email, `Order Confirmation - Pearl International`, customerEmailHtml);

  // Send to admin
  if (ADMIN_EMAIL) {
    await sendEmail(ADMIN_EMAIL, `New Order # ${orderData.orderId}`, adminEmailHtml);
  }
};
