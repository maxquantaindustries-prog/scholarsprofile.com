# Firebase Setup Guide for ScholarsProfile

## 📋 Overview
This document explains the Firebase integration for collecting user details before payment processing.

---

## 🚀 Quick Start

### 1. **Firebase Configuration** ✅
Already set up in: `src/config/firebase.ts`

Your Firebase credentials are configured with:
- **Project ID**: scholarsprofile-a9f14
- **Database**: Firestore (Cloud Firestore)
- **Analytics**: Enabled

### 2. **User Details Collection** ✅
When users click "Proceed to Payment", they see a form requesting:
- **Name** (required)
- **Email** (required, validated)
- **Contact Number** (required, minimum 10 digits)

Data is automatically saved to Firestore collection: `userDetails`

---

## 🗄️ Firestore Database Structure

### Collection: `userDetails`
```
userDetails/
├── {document-id-1}
│   ├── name: string
│   ├── email: string
│   ├── contactNumber: string
│   ├── planName: string (optional)
│   └── createdAt: Timestamp
├── {document-id-2}
│   └── ...
└── {document-id-3}
    └── ...
```

---

## 🔐 Firestore Security Rules Setup

### Steps to Apply Rules:

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com
   - Select your project: "scholarsprofile-a9f14"

2. **Navigate to Firestore Database**
   - Left sidebar → Firestore Database

3. **Go to Rules Tab**
   - Click "Rules" tab at the top

4. **Copy and Paste the Rules**
   - Find the file: `FIRESTORE_RULES.txt` in your project root
   - Copy all the rules
   - Paste into the Firebase Rules editor

5. **Publish the Rules**
   - Click "Publish" button
   - Wait for confirmation

### Security Rules Explanation:

```
✅ userDetails Collection:
   - CREATE: Allowed (anyone can submit form)
   - READ: Blocked (for privacy)
   - UPDATE/DELETE: Blocked (prevent tampering)

✅ payments Collection:
   - CREATE: Allowed
   - READ: Only user's own records
   - UPDATE/DELETE: Blocked

✅ Other Collections:
   - Deny all by default (secure)
```

---

## 📂 Project Structure

```
src/
├── config/
│   └── firebase.ts                 ← Firebase initialization
├── components/
│   └── UserDetailsForm.tsx         ← Form component
├── pages/
│   └── PaymentPage.tsx            ← Payment page with form modal
├── services/
│   └── emailService.ts            ← Email helpers (for future use)
└── ...

FIRESTORE_RULES.txt               ← Security rules for Firestore
```

---

## 🔄 How It Works

### User Flow:
1. User clicks "Proceed to Payment" on any plan
2. Modal opens with `UserDetailsForm`
3. User fills in Name, Email, Contact Number
4. Form validates data on client side
5. Data is saved to Firestore `userDetails` collection
6. Modal closes and payment page displays
7. Payment processing continues (future integration)

### Code Files Involved:

**UserDetailsForm.tsx**
- Form validation logic
- Firebase write operations
- Error handling
- Success callback

**PaymentPage.tsx**
- Shows/hides the form modal
- Passes plan name to form
- Handles form submission

**firebase.ts**
- Initializes Firebase
- Exports Firestore instance (`db`)

---

## 💾 Accessing Stored Data

### In Firebase Console:
1. Go to Firestore Database
2. Click on `userDetails` collection
3. View all submitted form data
4. You can:
   - View documents
   - Search by specific fields
   - Delete individual entries
   - Export data (Admin SDK)

### In Your Code (Admin Only):
```typescript
// This would run on a secure backend
import { collection, getDocs } from 'firebase/firestore'
import { db } from './config/firebase'

const userDetailsRef = collection(db, 'userDetails')
const snapshot = await getDocs(userDetailsRef)

snapshot.forEach((doc) => {
  console.log(doc.id, ' => ', doc.data())
})
```

---

## 📧 Email Integration (Future)

### Setup Email Service:

The `src/services/emailService.ts` file is ready for email integration.

**Options:**

#### Option 1: Firebase Cloud Functions (Recommended)
```typescript
// Backend Cloud Function
import * as functions from 'firebase-functions'
import * as nodemailer from 'nodemailer'

// Set up Nodemailer with your email service
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

exports.sendEmail = functions.firestore
  .document('userDetails/{documentId}')
  .onCreate(async (snap) => {
    const data = snap.data()
    
    await transporter.sendMail({
      from: 'noreply@scholarsprofile.in',
      to: data.email,
      subject: 'Payment Details Received',
      html: formatUserDetailsForEmail(data),
    })
  })
```

#### Option 2: SendGrid API
```bash
npm install @sendgrid/mail
```

#### Option 3: External Email Service
- Mailchimp
- AWS SES
- Twilio SendGrid
- Custom backend API

---

## 🔍 Verify Setup is Working

1. **Go to PaymentPage**
   - Navigate to: `http://localhost:5173/payment/advance`

2. **Fill the Form**
   - Enter test details
   - Click "Proceed to Payment"

3. **Check Firestore**
   - Go to Firebase Console
   - Check `userDetails` collection
   - Verify your test data is there

4. **Check Browser Console**
   - Open DevTools (F12)
   - Check for any Firebase errors
   - Confirm no console errors

---

## ⚠️ Important Notes

### Security Considerations:
- ✅ Rules prevent unauthorized data access
- ✅ Data is validated on client before submission
- ✅ No sensitive payment info stored (only user details)
- ⚠️ Consider adding CAPTCHA for production
- ⚠️ Consider rate limiting on endpoints

### Best Practices:
- Monitor Firestore read/write usage in Firebase Console
- Set up billing alerts to avoid unexpected costs
- Regularly backup important data
- Review security rules monthly
- Never expose Firebase credentials in client code (they're designed to be public but use rules for security)

---

## 🐛 Troubleshooting

### Issue: Form won't submit
**Solution:**
- Check browser console for errors
- Verify Firebase configuration in `src/config/firebase.ts`
- Check Firestore security rules allow `create`
- Ensure Firestore database is created

### Issue: Data not appearing in Firestore
**Solution:**
- Go to Firebase Console
- Check that `userDetails` collection exists
- Verify rules allow `create` action
- Check network tab in DevTools for failed requests

### Issue: CORS error
**Solution:**
- This shouldn't happen with Firebase
- If it does, check your Firebase configuration
- Ensure correct project ID and credentials

---

## 📞 Next Steps

1. ✅ Apply Firestore security rules (copy from `FIRESTORE_RULES.txt`)
2. ✅ Test the form on Payment page
3. ⏳ Integrate email notification service (when ready)
4. ⏳ Set up backend Cloud Function for email sending
5. ⏳ Add payment gateway integration (Razorpay, Stripe, etc.)

---

## 📚 Resources

- Firebase Docs: https://firebase.google.com/docs
- Firestore Security Rules: https://firebase.google.com/docs/firestore/security/start
- Firestore Database: https://firebase.google.com/docs/firestore/quickstart
- Cloud Functions: https://firebase.google.com/docs/functions

---

**Last Updated**: January 2026
**Project**: ScholarsProfile
**Firebase Project**: scholarsprofile-a9f14
