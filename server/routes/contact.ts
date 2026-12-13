import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

// Create email transporter using Gmail
const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // Your Gmail address
      pass: process.env.EMAIL_PASS, // Your Gmail App Password
    },
  });
};

// POST /api/contact - Handle contact form submissions
router.post("/contact", async (req, res) => {
  try {
    const { name, phone, address, message } = req.body;

    // Validate required fields
    if (!name || !phone) {
      return res.status(400).json({
        error: "Namn och telefonnummer krävs",
      });
    }

    // Check if email credentials are configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("❌ Email credentials not configured");
      return res.status(500).json({
        error: "E-postkonfiguration saknas på servern",
      });
    }

    const transporter = createTransporter();

    // Create timestamp
    const timestamp = new Date().toLocaleString("sv-SE", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    // HTML email template - Alltaxi branded
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2D5016 0%, #84A98C 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .header h2 { margin: 0; }
          .content { background-color: #FEFDF8; padding: 20px; border-radius: 0 0 8px 8px; }
          .info-box { background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #84A98C; }
          .info-box h3 { margin-top: 0; color: #2D5016; }
          .info-row { margin: 10px 0; }
          .info-label { font-weight: bold; color: #2D5016; }
          .message-box { background-color: white; padding: 20px; border: 1px solid #84A98C; border-radius: 8px; }
          .message-box h3 { margin-top: 0; color: #2D5016; }
          .message-text { white-space: pre-wrap; color: #334155; }
          .footer { margin-top: 30px; padding: 15px; background-color: #2D5016; color: white; border-radius: 8px; text-align: center; }
          .footer p { margin: 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🚛 Ny bokningsförfrågan från Alltaxi</h2>
          </div>
          
          <div class="content">
            <div class="info-box">
              <h3>Kontaktinformation</h3>
              <div class="info-row">
                <span class="info-label">Namn:</span> ${name}
              </div>
              <div class="info-row">
                <span class="info-label">Telefon:</span> ${phone}
              </div>
              ${address ? `<div class="info-row"><span class="info-label">Hämtningsadress:</span> ${address}</div>` : ""}
              <div class="info-row">
                <span class="info-label">Tid:</span> ${timestamp}
              </div>
            </div>
            
            ${
              message
                ? `
            <div class="message-box">
              <h3>Beskrivning av vad som ska hämtas</h3>
              <p class="message-text">${message}</p>
            </div>
            `
                : ""
            }
            
            <div class="footer">
              <p>Detta meddelande skickades från kontaktformuläret på Alltaxi webbplats</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Plain text version
    const textContent = `
Ny bokningsförfrågan från Alltaxi

KONTAKTINFORMATION:
Namn: ${name}
Telefon: ${phone}
${address ? `Hämtningsadress: ${address}` : ""}
Tid: ${timestamp}

${message ? `BESKRIVNING:\n${message}` : ""}

---
Detta meddelande skickades från kontaktformuläret på Alltaxi webbplats
    `;

    // Email options
    const mailOptions = {
      from: `"Alltaxi Örebro" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_RECIPIENT,
      subject: `[Alltaxi] Ny bokningsförfrågan från ${name}`,
      text: textContent,
      html: htmlContent,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    console.log(`✅ Contact form email sent for ${name} (${phone})`);

    res.status(200).json({
      success: true,
      message: "Meddelandet har skickats!",
    });
  } catch (error) {
    console.error("❌ Error sending contact form email:", error);

    res.status(500).json({
      error: "Det uppstod ett fel vid sändning av meddelandet",
    });
  }
});

// GET /api/contact/test - Test endpoint
router.get("/contact/test", (_req, res) => {
  res.json({
    message: "Contact API fungerar!",
    timestamp: new Date().toISOString(),
    emailConfigured: !!(process.env.EMAIL_USER && process.env.EMAIL_PASS),
  });
});

export default router;
