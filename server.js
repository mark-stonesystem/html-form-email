// ─────────────────────────────────────────────
//  server.js  —  Enquiry form email handler
//  Requires Node.js + npm install nodemailer express cors dotenv
// ─────────────────────────────────────────────

require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors()); // required — HTML file is served separately

// ─── CONFIGURATION — values loaded from .env ───────────────────────────────

const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_PASS = process.env.GMAIL_PASS;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const PORT = process.env.PORT || 3000;

// Guard: fail fast if any required env var is missing
if (!GMAIL_USER || !GMAIL_PASS || !ADMIN_EMAIL) {
  console.error("ERROR: Missing required environment variables in .env file.");
  console.error(
    "Please ensure GMAIL_USER, GMAIL_PASS, and ADMIN_EMAIL are set.",
  );
  process.exit(1);
}

// ───────────────────────────────────────────────────────────────────────────

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
});

app.post("/submit", async (req, res) => {
  const { name, company, phone, email } = req.body;

  // Basic server-side validation
  if (!name || !company || !phone || !email) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const mailOptions = {
    from: `"Enquiry Form" <${GMAIL_USER}>`,
    to: ADMIN_EMAIL,
    subject: `New Enquiry from ${name} — ${company}`,
    text: `
New enquiry received
─────────────────────
Name:     ${name}
Company:  ${company}
Phone:    ${phone}
Email:    ${email}
─────────────────────
    `.trim(),
    html: `
      <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; padding: 32px; border: 1px solid #e0d8cc; border-radius: 4px; background: #fffdf8;">
        <h2 style="font-size: 1.4rem; color: #1a1612; margin: 0 0 4px;">New Enquiry Received</h2>
        <p style="color: #7a7065; font-size: 0.85rem; margin: 0 0 24px;">Submitted via the website enquiry form</p>
        <table style="width:100%; border-collapse: collapse; font-size: 0.95rem;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e0d8cc; color: #7a7065; width: 110px;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e0d8cc; color: #1a1612; font-weight: 500;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e0d8cc; color: #7a7065;">Company</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e0d8cc; color: #1a1612; font-weight: 500;">${company}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e0d8cc; color: #7a7065;">Telephone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e0d8cc; color: #1a1612; font-weight: 500;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #7a7065;">Email</td>
            <td style="padding: 10px 0; color: #1a1612; font-weight: 500;">
              <a href="mailto:${email}" style="color: #c8492a;">${email}</a>
            </td>
          </tr>
        </table>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✓ Enquiry from ${name} (${company}) sent to ${ADMIN_EMAIL}`);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error("✗ Failed to send email:", err.message);
    res.status(500).json({ error: "Failed to send email." });
  }
});

app.listen(PORT, () => {
  console.log(`Enquiry server running at http://localhost:${PORT}`);
});
