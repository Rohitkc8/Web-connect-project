import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Error from './Error.jsx'
import Devinfo from './Devinfo.jsx'
import {BrowserRouter, Route,Routes  } from 'react-router-dom'
import Homepage from './Homepage.jsx'
import Clientpage from './Clientpage.jsx'
import Login from "./Login.jsx";
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
        <Route path='/' element={<Homepage/>}></Route>
        <Route path='/devinfo' element = {<Devinfo/>}></Route>
        <Route path='/clientpage' element = {<Clientpage/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='*' element = {<Error/>}></Route>
    </Routes>
  </BrowserRouter>
)
