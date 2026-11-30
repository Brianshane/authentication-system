import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import {api} from  "../Services/API"
function Login(){
    const navigate =useNavigate();
    const{login} =useAuth();

    const[formData ,setFormData]= useState({
        email:"",
        password:"",
    });
    const [error, setError]=useState("");
    const [loading , setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    //update form inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,[e.target.name]: e.target.value,
        });
    };

    //submit log in request
    const handleSubmit = async (e)=>{
        e.preventDefault();

        setError("");
        setLoading(true);

        try{
            const response = await api.post("/api/auth/login",{
                email:formData.email,
               password:formData.password, 
            });

            const{token,email} = response.data;

            //save authentication state
            login(token,email);
             //navigating dashboard
             navigate("/Dashboard");
        }
        catch(err){
            setError(err.response?.data?.message ||
                 "invalid email or password please try again");
        }finally
        {
            setLoading(false);
        }

    };

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-2">WELCOME BACK</h1>
                <p className="text-gray-500 text-center mb-8">
                  log in to your account
                </p>
                {error&&(<div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>)}
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2 font-medium">Emailaddress</label>
                        <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="please enter email"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"/>
                    </div>
                    <div>
                        <label className="block mb-2 font-medium">password</label>
                        <div className="relative">
                        <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="enter password"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500" />
                        <button
                        type="button"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                        </div>

                        </div>
                        <div className="text-right">
                        <Link
                        to="/forgot-password"
                        className="text-blue-600 hover:underline text-sm">Forgot Password?</Link>
                        </div>
                        <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 text-white py-3 font-semibold hover:bg-blue-700 disabled:opacity-50">
                            {loading? "logingin..." :"log in"}
                        </button>
                </form>
                <p className="text-center mt-6 text-gray-600">
                    dont have an account?
                    <Link
                    to="/register"
                    className="text-blue-600 font-semibold hover:underline">register</Link>
                </p>

            </div>
        </div>
    )


}export default Login