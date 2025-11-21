import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import Attractions from './pages/Attractions';
import Lodging from './pages/Lodging';
import Transportation from './pages/Transportation';
import BookNow from './pages/BookNow';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/attractions" element={<Attractions />} />
        <Route path="/lodging" element={<Lodging />} />
        <Route path="/transportation" element={<Transportation />} />
        <Route path="/book" element={<BookNow />} />
      </Route>
    </Routes>
  );
}

export default App;
