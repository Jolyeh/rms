import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/home-page'
import Dialog from './components/Dialog'
import RegisterPage from './pages/register-page'
import DashboardPage from './pages/dashboard-page'
import LoginPage from './pages/login-page'
import NotFoundPage from './pages/not-found-page'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import AddressPage from './pages/address-page'
import ReservationPage from './pages/reservation-page'
import SettingPage from './pages/setting-page'
import MyReservationPage from './pages/my-reservation-page'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path='/dashboard' element={<DashboardPage />} />
        <Route path="/address" element={<AddressPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/setting" element={<SettingPage />} />
        <Route path='/my-reservation' element={<MyReservationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Dialog />

      <ToastContainer position="top-right"
        autoClose={3000}
        theme="colored" />

    </BrowserRouter>
  )
}

export default App