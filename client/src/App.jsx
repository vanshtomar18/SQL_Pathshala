import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Assignments from './pages/Assignments/Assignments';
import Attempt from './pages/Attempt/Attempt';
import './styles/global.scss';

function App() {
  return (
    <Router>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/attempt/:id" element={<Attempt />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
