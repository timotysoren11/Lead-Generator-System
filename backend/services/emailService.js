const trackingPixel = `http://localhost:5000/api/tracking/open/${lead._id}`;
const trackingLink = `http://localhost:5000/api/tracking/click/${lead._id}`;

const mailOptions = {
  from: process.env.EMAIL_USER,
  to: lead.email,
  subject: "Thank You for Contacting Us",
  html: `
    <div style="font-family: Arial, sans-serif;">
      <h2>Hello ${lead.fullName},</h2>

      <p>Thank you for contacting us.</p>

      <p><strong>Your Requirement:</strong></p>

      <p>${lead.requirement}</p>

      <br>

      <a href="${trackingLink}"
         style="
            background:#2563eb;
            color:white;
            padding:12px 20px;
            text-decoration:none;
            border-radius:5px;">
        Visit Our Website
      </a>

      <img
        src="${trackingPixel}"
        width="1"
        height="1"
        style="display:none;"
      />

      <br><br>

      <p>Regards,</p>
      <h3>Lead Management Team</h3>
    </div>
  `,
};