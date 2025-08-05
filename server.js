const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  // Nodemailer transporter setup — Gmail example
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourgmail@gmail.com", // अपना gmail डालो
      pass: "your_app_password_here", // Gmail app password डालो
    },
  });

  let mailOptions = {
    from: email,
    to: "yourgmail@gmail.com", // जहां mail आएगा, वही अपना email डालो
    subject: `Portfolio Contact Form: Message from ${name}`,
    text: message,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.error(err);
      res.status(500).send({ success: false, message: "Failed to send email" });
    } else {
      console.log("Email sent: " + info.response);
      res.send({ success: true, message: "Email sent successfully" });
    }
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
