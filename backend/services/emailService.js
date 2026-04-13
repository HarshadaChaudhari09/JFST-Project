/**
 * Email Service
 * Handles email notifications
 */

const nodemailer = require('nodemailer');

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

/**
 * Send Booking Confirmation Email
 */
const sendBookingConfirmation = async (userEmail, bookingDetails) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: userEmail,
      subject: 'Booking Confirmation - ServiceHub',
      html: `
        <h2>Booking Confirmed!</h2>
        <p>Your booking has been confirmed.</p>
        <p><strong>Booking ID:</strong> ${bookingDetails.bookingNumber}</p>
        <p><strong>Service:</strong> ${bookingDetails.serviceName}</p>
        <p><strong>Date:</strong> ${new Date(bookingDetails.serviceDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${bookingDetails.timeSlot?.start} - ${bookingDetails.timeSlot?.end}</p>
        <p><strong>Provider:</strong> ${bookingDetails.providerName}</p>
        <p><strong>Amount:</strong> ₹${bookingDetails.finalPrice}</p>
        <p>Thank you for using ServiceHub!</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Booking confirmation email sent to ${userEmail}`);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

/**
 * Send Booking Accepted Email
 */
const sendBookingAccepted = async (userEmail, providerName, bookingDetails) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: userEmail,
      subject: 'Your Booking has been Accepted - ServiceHub',
      html: `
        <h2>Great News!</h2>
        <p>${providerName} has accepted your booking.</p>
        <p><strong>Booking ID:</strong> ${bookingDetails.bookingNumber}</p>
        <p>You can now chat with the service provider to confirm details.</p>
        <p><a href="${process.env.FRONTEND_URL}/bookings/${bookingDetails.bookingId}">View Booking</a></p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

/**
 * Send Review Reminder Email
 */
const sendReviewReminder = async (userEmail, bookingDetails) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: userEmail,
      subject: 'Please Review Your Service - ServiceHub',
      html: `
        <h2>How was your service?</h2>
        <p>We'd love to hear about your experience with ${bookingDetails.providerName}.</p>
        <p>Your feedback helps other users make informed decisions.</p>
        <p><a href="${process.env.FRONTEND_URL}/bookings/${bookingDetails.bookingId}/review">Leave a Review</a></p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

/**
 * Send Welcome Email
 */
const sendWelcomeEmail = async (userEmail, firstName) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: userEmail,
      subject: 'Welcome to ServiceHub!',
      html: `
        <h2>Welcome ${firstName}!</h2>
        <p>We're excited to have you on ServiceHub.</p>
        <p>ServiceHub is your one-stop solution for local services like plumbing, electrical work, cleaning, and much more.</p>
        <p><strong>Get started:</strong></p>
        <ul>
          <li>Browse services in your area</li>
          <li>Book services with trusted providers</li>
          <li>Rate and review services</li>
        </ul>
        <p><a href="${process.env.FRONTEND_URL}">Start Browsing Services</a></p>
      `
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

module.exports = {
  sendBookingConfirmation,
  sendBookingAccepted,
  sendReviewReminder,
  sendWelcomeEmail
};
