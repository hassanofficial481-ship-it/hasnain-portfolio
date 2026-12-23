
const nodemailer = require("nodemailer");

module.exports = async function handler(req, res) {

  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed."
    });
  }

  try {

    const { name, email, subject, message } = req.body || {};

    // Check required fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields."
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Validate lengths
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "Your submitted information is too long."
      });
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email."
      });
    }

    // Check Gmail environment variables
    if (
      !process.env.EMAIL_USER ||
      !process.env.EMAIL_PASS ||
      !process.env.RECEIVER_EMAIL
    ) {
      console.error("Email environment variables are missing.");

      return res.status(500).json({
        success: false,
        message: "Email service is not configured."
      });
    }

    // Gmail transporter
   const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER.trim(),
    pass: process.env.EMAIL_PASS.replace(/\s/g, "")
  }
});

    // Send email
    await transporter.sendMail({

      from: process.env.EMAIL_USER,

      to: process.env.RECEIVER_EMAIL,

      replyTo: cleanEmail,

      subject: `Portfolio Contact: ${cleanSubject}`,

      text: `
New Portfolio Contact Message

Name: ${cleanName}

Email: ${cleanEmail}

Subject: ${cleanSubject}

Message:
${cleanMessage}
      `

    });

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!"
    });

  } catch (error) {

    console.error("Contact API Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send message. Please try again."
    });

  }

};
