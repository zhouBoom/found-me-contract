import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Counter from './pages/Counter';
import Projects from './pages/Projects';
import CreateProject from './pages/CreateProject';
import './index.css';

function App() {
  return (
    <Router>
      <WalletProvider>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/create" element={<CreateProject />} />
          </Routes>
        </div>
      </WalletProvider>
    </Router>
  );
}

export default App;