import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SiteHeader } from '@/components/layout/SiteHeader'
import HomePage from '@/pages/index'
import EscritosPage from '@/pages/escritos/index'
import WritingPage from '@/pages/escritos/[slug]'
import MusicaPage from '@/pages/musica'
import FotografiaPage from '@/pages/fotografia'
import DisenosPage from '@/pages/disenos'

export default function App() {
  return (
    <BrowserRouter>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/escritos" element={<EscritosPage />} />
        <Route path="/escritos/:slug" element={<WritingPage />} />
        <Route path="/musica" element={<MusicaPage />} />
        <Route path="/fotografia" element={<FotografiaPage />} />
        <Route path="/disenos" element={<DisenosPage />} />
      </Routes>
    </BrowserRouter>
  )
}
