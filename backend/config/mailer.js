const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();


const sendMail = (token,email) => {

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL,
          pass: process.env.PASSWORD
        }
      });
      
      const mailOptions = {
        from: process.env.EMAIL,
        to: email,
        subject: 'Password Reset',
        html: `<a href=${process.env.BASE_URL}/reset-password/${token}>Reset Password</a>`
      };
      
      transporter.sendMail(mailOptions, function(error, info){
        if (error) {
          throw Error(error)
        } else {
          console.log('Email sent: ' + info.response);
        }
      });
}

module.exports = sendMail;
