import { useState } from "react";
import {Link} from "react-router-dom"
import {api} from "../Services/API"

function ForgotPassword(){
    const [email ,setEmail]=useState("")
   const [message,setMessage]=useState("")
    const [error,setError]=useState("")

    const [loading,setLoading]=useState(false)

    const handleSubmit = async(e)=>{
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

      try{
        const response =await api.post("/api/auth/forgot-password",{email});
        setMessage(response.data.message ||"if the acc exist the acc reset link has been sent");

      }
      catch(err){
        setError(err.response?.data?.message ||"we are unable to rset your password please try again");
      }
      finally{setLoading(false)}
    };

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className = "w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-8">ForgotPassword?</h1>
                <p className="text-gray-500 text-center mb-8">enter your email for password reset</p>
                {message&&(<div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
                {message}</div>
                )}

            {error&&(<div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                {error}</div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block mb-2 font-medium">email address</label>
                        <input
                        type="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        placeholder="please enter email"
                        required
                        className="w-full border border-gray-3000 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" />

                    </div>
                    <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50">
                        {loading ? "sending request...":"reset password"}
                    </button>
                </form>

                <p className="text-center mt-6 text-gray-600">
                    remember your pasword{""}
                    <Link
                    to = "/login"
                    className="text-blue-700 font-semibold hover:underline">login</Link>
                </p>
            </div>
        </div>
    )
}

export default ForgotPassword