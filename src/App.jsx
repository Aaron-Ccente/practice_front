import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import User from './pages/User'
import UserEdit from './pages/UserEdit'
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/user' element={<User/>}></Route>
        <Route path='/user/:id' element={<UserEdit/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
