import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ChokingGuide } from './pages/ChokingGuide'
import { EmergencyHome } from './pages/EmergencyHome'
import { EmergencyTopicPage } from './pages/EmergencyTopic'
import { GuidePage } from './pages/GuidePage'
import { PrepHome } from './pages/PrepHome'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<PrepHome />} />
        <Route path="/prep" element={<PrepHome />} />
        <Route path="/prep/choking" element={<ChokingGuide />} />
        <Route path="/prep/:slug" element={<GuidePage />} />
        <Route path="/emergency" element={<EmergencyHome />} />
        <Route path="/emergency/:topic" element={<EmergencyTopicPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
