  const path = require("path");
  const express = require("express");
  const nodemailer = require("nodemailer");
  const cors = require("cors");
  const helmet = require("helmet");
  const rateLimit = require("express-rate-limit");
  require("dotenv").config();

  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(helmet());

  app.use(cors({
    origin: [
      "http://127.0.0.1:5500",
      "http://localhost:5500",
      "https://hasnain-portfolio-lac.vercel.app"
    ]
  }));

  app.use(express.json({ limit: "10kb" }));

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later."
    }
  });


  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  });

  app.post("/api/contact", contactLimiter, async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !subject || !message) {
        return res.status(400).json({
          success: false,
          message: "Please fill in all fields."
        });
      }

      if (
        name.length > 100 ||
        email.length > 254 ||
        subject.length > 150 ||
        message.length > 5000
      ) {
        return res.status(400).json({
          success: false,
          message: "Your submitted information is too long."
        });
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email."
        });
      }

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.RECEIVER_EMAIL,
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        text: `
  Name: ${name}
  Email: ${email}
  Subject: ${subject}

  Message:
  ${message}
        `
      });

      res.json({
        success: true,
        message: "Your message has been sent successfully!"
      });

    } catch (error) {
      console.error("Email error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to send message. Please try again."
      });
    }
  });

  app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
  });
  transporter.verify((error, success) => {
    if (error) {
      console.log("Gmail connection failed:", error.message);
    } else {
      console.log("Gmail connection successful!");
    }
  });