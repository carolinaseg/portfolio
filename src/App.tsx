
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About';
import SmartSearch from './components/sections/proyectsSection/SmartSearch';
import AccessibleAI from './components/sections/proyectsSection/AccessibleAI';
import AccessibilityAssistantPanel from './eleazar/accessibility/accessibilityAssistentPanel';


function App() {

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* PROJECTS */}
          <Route path="/projects/smart-search" element={<SmartSearch />} />
          <Route path="/projects/ai-assistant" element={<AccessibleAI />} />
        </Routes>
        <AccessibilityAssistantPanel />
      </Layout>
    </BrowserRouter>
  );
}

export default App
