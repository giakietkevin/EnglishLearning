import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { useInitializeStore } from './hooks/useInitializeStore'

// Pages
import { VocabularyPage } from './pages/VocabularyPage'
import { ListeningPage } from './pages/ListeningPage'
import { SpeakingPage } from './pages/SpeakingPage'
import { FlashcardsPage } from './pages/FlashcardsPage'

function App() {
  // Initialize store from localStorage on startup
  useInitializeStore()

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<VocabularyPage />} />
          <Route path="/listening" element={<ListeningPage />} />
          <Route path="/speaking" element={<SpeakingPage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
