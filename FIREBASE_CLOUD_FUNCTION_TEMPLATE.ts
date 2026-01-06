/**
 * FIREBASE CLOUD FUNCTION - Email Service
 * 
 * Deploy this as a Cloud Function to automatically send emails when users submit details
 * 
 * Installation:
 * 1. Install Firebase CLI: npm install -g firebase-tools
 * 2. Run: firebase init functions
 * 3. Install dependencies in functions folder: npm install nodemailer
 * 4. Add this code to functions/src/index.ts
 * 5. Deploy: firebase deploy --only functions
 */

// This is a TEMPLATE for Firebase Cloud Functions
// You would place this in your Firebase Functions project

/*
import * as functions from 'firebase-functions'
import * as nodemailer from 'nodemailer'

// Configure your email service
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

// Alternative: SendGrid
// const sgMail = require('@sendgrid/mail')
// sgMail.setApiKey(process.env.SENDGRID_API_KEY)

/**
 * Trigger when a new user details document is created
 * Automatically sends confirmation email
 */
/*
export const sendUserDetailsConfirmation = functions.firestore
  .document('userDetails/{documentId}')
  .onCreate(async (snap) => {
    const userData = snap.data()

    const emailContent = `
      <h2 style="color: #1e3a5f;">Payment Details Received</h2>
      <p>Dear ${userData.name},</p>
      <p>Thank you for submitting your details. We have received your information and will process your payment shortly.</p>
      
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #1e3a5f; margin-top: 0;">Your Details:</h3>
        <p><strong>Name:</strong> ${userData.name}</p>
        <p><strong>Email:</strong> ${userData.email}</p>
        <p><strong>Contact:</strong> ${userData.contactNumber}</p>
        ${userData.planName ? `<p><strong>Plan:</strong> ${userData.planName}</p>` : ''}
      </div>
      
      <p>What's next?</p>
      <ul>
        <li>We will send you payment instructions within 24 hours</li>
        <li>You'll receive updates at the email address provided</li>
        <li>For immediate queries, reach out via WhatsApp: +91 8882453059</li>
      </ul>
      
      <p>If any information is incorrect, please reply to this email immediately.</p>
      
      <p style="color: #666; margin-top: 30px; font-size: 14px;">
        Best regards,<br/>
        <strong>ScholarsProfile Team</strong><br/>
        contact@scholarsprofile.in
      </p>
    `

    try {
      await transporter.sendMail({
        from: 'noreply@scholarsprofile.in',
        to: userData.email,
        subject: 'Payment Details Received - ScholarsProfile',
        html: emailContent,
        cc: 'contact@scholarsprofile.in', // Admin copy
      })

      console.log(`Email sent to ${userData.email}`)
      return { success: true }
    } catch (error) {
      console.error('Error sending email:', error)
      throw new functions.https.HttpsError('internal', 'Failed to send email')
    }
  })

/**
 * Optional: HTTP endpoint to send emails on demand
 */
/*
export const sendPaymentReminder = functions.https.onCall(async (data, context) => {
  const { email, name, planName } = data

  const emailContent = `
    <h2 style="color: #1e3a5f;">Payment Reminder</h2>
    <p>Dear ${name},</p>
    <p>We hope you're progressing well with your ${planName} plan.</p>
    <p>If you haven't completed your payment yet, please let us know if you need any assistance.</p>
    <p>Contact us: contact@scholarsprofile.in or WhatsApp: +91 8882453059</p>
  `

  try {
    await transporter.sendMail({
      from: 'noreply@scholarsprofile.in',
      to: email,
      subject: `Payment Reminder - ${planName}`,
      html: emailContent,
    })

    return { success: true, message: 'Email sent' }
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Failed to send email')
  }
})
*/

// ============================================
// ALTERNATIVE: Using SendGrid
// ============================================

/*
import * as functions from 'firebase-functions'
import * as sgMail from '@sendgrid/mail'

const apiKey = process.env.SENDGRID_API_KEY
if (!apiKey) {
  throw new Error('SENDGRID_API_KEY environment variable is not set')
}
sgMail.setApiKey(apiKey)

export const sendUserDetailsConfirmation = functions.firestore
  .document('userDetails/{documentId}')
  .onCreate(async (snap) => {
    const userData = snap.data()

    const msg = {
      to: userData.email,
      from: 'noreply@scholarsprofile.in',
      subject: 'Payment Details Received - ScholarsProfile',
      html: `
        <h2>Payment Details Received</h2>
        <p>Dear ${userData.name},</p>
        <p>Thank you for your submission. We'll be in touch shortly.</p>
      `,
    }

    try {
      await sgMail.send(msg)
      console.log(`Email sent to ${userData.email}`)
      return { success: true }
    } catch (error) {
      console.error('Error sending email:', error)
      throw error
    }
  })
*/

// ============================================
// ENVIRONMENT VARIABLES TO SET IN FIREBASE
// ============================================

/*
1. For Nodemailer:
   firebase functions:config:set gmail.email="your-email@gmail.com" gmail.password="your-app-password"

   Note: For Gmail, use an App Password (2FA enabled account):
   https://myaccount.google.com/apppasswords

2. For SendGrid:
   firebase functions:config:set sendgrid.api_key="your-sendgrid-api-key"

3. View your config:
   firebase functions:config:get

4. Deploy with config:
   firebase deploy --only functions
*/

// ============================================
// SETUP INSTRUCTIONS
// ============================================

/*
Step 1: Create Firebase Project Directory (if not exists)
  cd path/to/your/project
  firebase init functions

Step 2: Install Email Dependencies
  cd functions
  npm install nodemailer  (for Nodemailer)
  OR
  npm install @sendgrid/mail  (for SendGrid)

Step 3: Update functions/package.json
  Add to scripts:
  "deploy": "firebase deploy --only functions"

Step 4: Copy this code to functions/src/index.ts

Step 5: Set Environment Variables
  firebase functions:config:set gmail.email="your-email" gmail.password="your-password"

Step 6: Deploy
  firebase deploy --only functions

Step 7: Verify in Firebase Console
  - Go to Functions tab
  - Check logs for any errors
  - Test with a form submission
*/
