// This file contains utilities for handling user details and sending emails
// Currently set up for future integration with a backend email service

import type { UserDetails } from '../components/UserDetailsForm'

/**
 * Send email notification when user details are submitted
 * This requires a backend endpoint to handle email sending (using Firebase Functions or external service)
 * 
 * For future implementation options:
 * 1. Firebase Cloud Functions
 * 2. SendGrid API
 * 3. Nodemailer with backend
 * 4. Any email service provider
 */
export const sendUserDetailsConfirmation = async (userDetails: UserDetails) => {
  try {
    // Example implementation for Firebase Cloud Function
    // const response = await fetch(
    //   'https://us-central1-scholarsprofile-a9f14.cloudfunctions.net/sendEmail',
    //   {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       to: userDetails.email,
    //       subject: 'Payment Details Received - ScholarsProfile',
    //       templateData: userDetails,
    //     }),
    //   }
    // )

    // For now, just log the data
    console.log('User Details Received:', userDetails)

    // Return success
    return {
      success: true,
      message: 'Details saved successfully',
      userDetails,
    }
  } catch (error) {
    console.error('Error sending email:', error)
    return {
      success: false,
      message: 'Failed to send confirmation email',
      error,
    }
  }
}

/**
 * Retrieve user details from Firestore (admin use)
 * This should only be called from a secure backend
 */
export const retrieveUserDetails = async (userId: string) => {
  try {
    // This would be called from your backend API
    // const response = await fetch(`/api/user-details/${userId}`)
    // const data = await response.json()
    // return data

    console.log('Retrieve user details for:', userId)
    return null
  } catch (error) {
    console.error('Error retrieving user details:', error)
    return null
  }
}

/**
 * Format user details for email template
 */
export const formatUserDetailsForEmail = (userDetails: UserDetails): string => {
  return `
    <h2>Payment Details Confirmation</h2>
    <p>Dear ${userDetails.name},</p>
    <p>Thank you for submitting your details. Here's a summary of what we have on file:</p>
    
    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
      <p><strong>Full Name:</strong> ${userDetails.name}</p>
      <p><strong>Email:</strong> ${userDetails.email}</p>
      <p><strong>Contact Number:</strong> ${userDetails.contactNumber}</p>
      ${userDetails.planName ? `<p><strong>Selected Plan:</strong> ${userDetails.planName}</p>` : ''}
    </div>
    
    <p>We will use this information for:</p>
    <ul>
      <li>Processing your payment</li>
      <li>Project updates and communication</li>
      <li>Invoice and receipt delivery</li>
    </ul>
    
    <p>If any information is incorrect, please reach out to us immediately at contact@scholarsprofile.in</p>
    
    <p>Best regards,<br/>
    ScholarsProfile Team</p>
  `
}
