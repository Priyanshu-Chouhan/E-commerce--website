import { Link } from "react-router-dom";

export const Login = () => {
  return (
     <div className="h-screen overflow-y-auto flex items-center justify-center bg-gray-500 px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-red-500 font-bold text-center">Login Page</h1>
        
    <form className="space-y-6">
      
      <div>
        <div>
          <label 
          htmlFor="email"
        className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input 
          type="email"
          placeholder = "Enter your mail"
          className="w-full px-4 py-3 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
           required />
        </div>
        <div>
          <label 
          htmlFor="passwprd"
         className="block text-sm font-medium text-gray-700 mb-1"
          >Password</label>
          <input 
          type="password"
          placeholder = "Enter your password"
          className="w-full px-4 py-3 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
          required />
        </div>
      </div>
      <p>
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold
         hover:bg-blue-700 transition-all shadow-md">Login</button>
      </p>
    </form>
    <p className="text-center text-gray-600 mt-8">
        Don't have an account?{' '} 
        <Link to="/register" className="text-blue-600 font-bold hover:underline"> Register</Link>
        <div>
         <Link to="/" className="text-blue-600 font-bold hover:underline">Home</Link>
       </div>
    </p>
   
   </div>

    </div>
  );
};
