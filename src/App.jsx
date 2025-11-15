import './App.css'
import Registration from './Pages/Registration'
import Login from './Pages/Login'
import Home from './Pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Registration />} />
      <Route path='/login' element={<Login />} />
      <Route path='/home' element={<Home />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
