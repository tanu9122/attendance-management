
import { BrowserRouter ,Route,Routes} from 'react-router-dom'
import './App.css'
import Signup from './pages/Signup'
import Login from "./pages/Login"
import Dashboard from './pages/Dashboard'
import Navbar from "./Components/Navbar";
import MyLeaves from './Components/MyLeaves'
import MyAttendance from './Components/MyAttendance'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'
import Attendance from './pages/Attendance'
function App() {
  
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Signup/>}></Route>
      <Route path='/login' element={<Login></Login>}></Route>
      <Route path='/my-leaves' element={<MyLeaves></MyLeaves>}></Route>
      <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
      <Route path="/admin" element={<AdminDashboard />} />
     <Route path="/profile" element ={<Profile/>}></Route>
     <Route path="/attendance" element={<Attendance></Attendance>}></Route>   
      {/* <Route path="/my-attendance" element={<MyAttendance></MyAttendance>}></ROute> */}
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
