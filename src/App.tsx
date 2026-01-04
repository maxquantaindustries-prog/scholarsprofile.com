import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SampleProfile from './pages/SampleProfile'
import ConsultationPage from './pages/ConsultationPage'
import PaymentPage from './pages/PaymentPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sample-profile" element={<SampleProfile />} />
        <Route path="/consultation" element={<ConsultationPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/payment/advance" element={<PaymentPage stage="advance" />} />
        <Route path="/payment/final" element={<PaymentPage stage="final" />} />
      </Routes>
    </Router>
  )
}

export default App
