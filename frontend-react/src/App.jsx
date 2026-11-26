import './App.css';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RetrievePage from './pages/RetrievePage';
import UpdatePage from './pages/UpdatePage';
import CreatePage from './pages/CreatePage';


function App() {

  const [exerciseToUpdate, setExerciseToUpdate] = useState({});

  return (
    <div className="app">
        <Router>

          <header>
            <nav className="app-nav">
              <Link to="/">Home</Link>
              <Link to="/create">Create</Link>
            </nav>
          </header>
          
          <main>
          <Routes>
            <Route path="/" element={<RetrievePage setExerciseToUpdate={setExerciseToUpdate} />}></Route>
            <Route path="/create" element={<CreatePage />}></Route>
            <Route path="/update" element={<UpdatePage exerciseToUpdate={exerciseToUpdate} />}></Route>
          </Routes>
          </main>

          <footer>
            <p>&copy; 2026 Vegesnam</p>
          </footer>
        </Router>
    </div>
  );
}

export default App;