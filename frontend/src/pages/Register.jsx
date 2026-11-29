import { useState } from "react";
import {Link, useNavigate} from "react-router-dom"
import{api} from "../Services/API"

function Register(){
    const navigate = useNavigate();

    //formdata
    const[formData, setFormData]=useState({
        fullName:"",
        email:"",
        password:"",
        confirmPassword:"",

    });

    const [error , setError]= useState("");
    const[success, setSuccess] = useState("");
    const[loading , setLoading] = useState(false);
    const[showPassword, setShowPassword] = useState(false);
    const[showConfirmPassword, setShowConfirmPassword] = useState(false);

    //handling input changes
    const handleChange = (e) =>{
        setFormData({...formData , [e.target.name]: e.target.value});
    };


   //hande form submission
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");

        //CheckPasswords
        if(formData.password !== formData.confirmPassword){
            setError("password does not match");
            return;
        }
        setLoading(true);
        try{
            const response = await api.post("/api/auth/register",{
                fullName:formData.fullName,
                email:formData.email,
                password:formData.password

            });

            setSuccess(
                typeof response.data === "string"
                ? response.data
                : response.data?.message || "Registration successful"
            );
            setTimeout(()=>{navigate("/Login")},1500)
        }
        catch(err){
            setError(
                err.response?.data?.message ||
                 err.response?.data ||
                 "Registration failed. Please try again"
            );
        } finally {setLoading (false)}

        
    };
    return(
        <div className = "min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
            <div className= "w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className = "text-3xl font-bold text-center mb-2">
                    create account
                </h1>
                <p className = "text-gray-500 text-center mb-8">
                    Register to get started
                </p>
                {error && 
                (<div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {error}
                    </div>)}
                    {success &&
                    (<div className="bg-green-700 text-green-100 p-3 rounded-lg mb-3">
                        {success}

                    </div>)}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block mb-2 font-medium">fullName</label>
                            <input 
                            type="text"
                            name="fullName" 
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="enter fullName"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">emailaddress</label>
                            <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="please enter valid email"
                            required
                            className="w-full border border-ray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                         <div>
                            <label className="block mb-2 font-medium">password</label>
                            <div className="relative">
                                <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="enter userpassword"
                                required
                                className="w-full border border-gray-300 rounded-lg p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
                                />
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
                         <div>
                            <label className="block mb-2 font-medium">confirmpassword</label>
                            <div className="relative">
                                <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="confirm pasword"
                                required
                                className="w-full border border-gray-300 rounded-lg p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button
                                type="button"
                                onClick={() => setShowConfirmPassword((visible) => !visible)}
                                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-600 hover:text-blue-600"
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>
                            
                            <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50">
                                {loading? "creating account..." :"register"}
                            </button>

                        
                        
                    </form> 
        <p className="text-center mt-6 text-gray-600">
            Already have an account{""}
            <Link
            to="/Login"
            className="text-blue-600 font-semibold hover:underline">Login</Link>
        </p>

                    


            </div>
        </div>
    )

}export default Register;