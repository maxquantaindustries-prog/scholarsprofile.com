import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SampleProfile from './pages/SampleProfile'
import ConsultationPage from './pages/ConsultationPage'
import PaymentPage from './pages/PaymentPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import ProjectStatusPage from './pages/ProjectStatusPage'
import ClientLoginPage from './pages/ClientLoginPage'
import AdminLoginPage from './pages/AdminLoginPage'
import ClientDashboard from './pages/ClientDashboard'
import AdminDashboard from './pages/AdminDashboard'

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
        <Route path="/payment/success" element={<PaymentSuccessPage />} />
        <Route path="/project-status" element={<ProjectStatusPage />} />
        <Route path="/client-login" element={<ClientLoginPage />} />
        <Route path="/client-dashboard" element={<ClientDashboard />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  )
}

export default App
