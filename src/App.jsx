import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Usuarios from './Usuarios';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/usuario" element={<Usuarios />} />
      </Routes>
    </Router>
  );
}

export default App;
