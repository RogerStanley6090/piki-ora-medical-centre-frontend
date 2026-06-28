import {BrowserRouter, Route, Routes} from "react-router";
import Navigation from "./components/Navigation";
import Login from "./components/Login";
import Register from "./components/Register";
import DoctorList from "./components/DoctorList";
import MyAppointments from "./components/MyAppointments";
import AdminDashboard from "./components/AdminDashboard";
import ManageDoctors from "./components/ManageDoctors";
import ManageSlots from "./components/ManageSlots";
import ManageAppointments from "./components/ManageAppointments";
import ManagePatients from "./components/ManagePatients";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
    return (
        <div className="App">
            <Navigation/>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<DoctorList/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/doctors" element={<DoctorList/>}/>
                    <Route path="/my-appointments" element={<MyAppointments/>}/>
                    <Route path="/admin" element={<AdminDashboard/>}/>
                    <Route path="/admin/doctors" element={<ManageDoctors/>}/>
                    <Route path="/admin/slots" element={<ManageSlots/>}/>
                    <Route path="/admin/appointments" element={<ManageAppointments/>}/>
                    <Route path="/admin/patients" element={<ManagePatients/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
