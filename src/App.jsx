import { BrowserRouter, Route, Routes, NavLink } from 'react-router-dom'
import Main from './pages/main'
import GoogleTranslate from './pages/google'
import './index.css'
import './App.css'
import Detail from './pages/detail'
import Edit from './pages/edit'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="app-navbar">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            📝 Notes
          </NavLink>
          <NavLink to="/google-translate" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            🌐 Translate
          </NavLink>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path='/' element={<Main/>}/>
            <Route path='/detail/:id' element={<Detail/>}/>
            <Route path='/edit/:id' element={<Edit/>}/>
            <Route path='/google-translate' element={<GoogleTranslate/>}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
