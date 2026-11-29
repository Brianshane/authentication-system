import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import { useAuth } from "./context/AuthContext";
import Register from "./pages/Register";
import Login from "./pages/Login";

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
      path ="/ForgotPassword"
      element = {<h1>ForgotPassword page</h1>} />

      <Route
      path = "/ResetPassword"
      element ={<h1>ResetPassword page</h1>} />

      <Route
      path = "/Dashboard"
      element = {
        isAuthenticated ?<h1>dashboard</h1>:<Navigate to = "/Login" replace /> 
      } />
      <Route
      path = "*"
      element = {<Navigate to="/register" replace />} />

    </Routes>
    </BrowserRouter>
  );
}

export default App;