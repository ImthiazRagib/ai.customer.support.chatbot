import { Navigate, Route, Routes } from 'react-router'
import { LandingPage } from '../components/landing-page'
import { AboutUs } from '../components/about-us/AboutUs'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes