import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: 'AIzaSyCV0CWTM3rccSGwajbJXh_FSJ3DVc5jUpY',
  authDomain: 'scholarsprofile-a9f14.firebaseapp.com',
  projectId: 'scholarsprofile-a9f14',
  storageBucket: 'scholarsprofile-a9f14.firebasestorage.app',
  messagingSenderId: '441882742652',
  appId: '1:441882742652:web:3b2e71e972aef6f3ed5ef9',
  measurementId: 'G-9LX90SSBMM',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

// Initialize Analytics
export const analytics = getAnalytics(app)

export default app
