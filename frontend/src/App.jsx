import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import { useAuth } from "./context/AuthContext";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
const {isAuthenticated} = useAuth();


  return (
    <BrowserRouter>
    <Routes>
      <Route
      path ="/"
      element = {<Navigate to= "/register" replace />}/>

      
      <Route path="/register" element={<Register />} />

      <Route
      path ="/Login"  element = {<Login/>}/>

      <Route
      path ="/forgot-password"
      element = {<ForgotPassword/>} />

      <Route
      path = "/reset-password"
      element ={<ResetPassword />} />

      <Route
      path = "/Dashboard"
      element = {
        isAuthenticated ? <Dashboard /> : <Navigate to="/Login" replace />
      } />
      <Route
      path = "*"
      element = {<Navigate to="/register" replace />} />

    </Routes>
    </BrowserRouter>
  );
}

export default App;