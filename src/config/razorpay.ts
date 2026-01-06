// Razorpay Configuration
export const RAZORPAY_KEY_ID = 'rzp_test_jisEdmfxPgYChA'

// Initialize Razorpay script
export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

// Razorpay Payment Interface
export interface RazorpayPaymentOptions {
  key: string
  amount: number // Amount in paise (multiply by 100)
  currency: string
  name: string
  description: string
  order_id?: string
  prefill?: {
    name?: string
    email?: string
    contact?: string
  }
  handler: (response: RazorpayPaymentResponse) => void
  modal?: {
    ondismiss?: () => void
  }
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string
  razorpay_order_id?: string
  razorpay_signature?: string
}

// Declare Razorpay type
declare global {
  interface Window {
    Razorpay: any
  }
}
