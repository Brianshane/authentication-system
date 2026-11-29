import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import { useAuth } from "./context/AuthContext";
import Register from "./pages/Register";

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
      path ="/Login"
      element = {<h1>Login page</h1>} />

      <Route
      path ="/ForgotPasword"
      element = {<h1>ForgotPasword page</h1>} />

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