import logo from './logo.svg';
import './App.css';
import { Login, Logout } from './components/login';
import { Routes, Route, Link } from 'react-router-dom';
import { v4 as uuidV4 } from 'uuid';
import { Counter, StockLive } from './components/utils/counter';
import { Rent } from './components/utils/rent';
function App() {
  return (
    <div className="App">
      <nav>
        <Link to={`/login/${uuidV4()}`}>login</Link> |{' '}
        <Link to={`/login/${uuidV4()}`}>logout</Link> |{' '}
        <Link to="/stocks">stocks</Link> |{' '}
        <Link to="/rent">rent</Link>
      </nav>
      <Routes>
        <Route path="/login/:id" element={<Login />} />
        <Route path="/logout/:id" element={<Logout />} />
        <Route path="/stocks" element={<StockLive />} />
        <Route path="/rent" element={<Rent />} />
      </Routes>
    </div>
  );
}

export default App;
