import { Link } from "react-router-dom";
export const Register = () => {
  return (
    <div className="h-screen overflow-y-auto flex items-center justify-center bg-gray-500 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-red-500 font-bold text-center text-xl">Registration Page</h1>

        <form className="space-y-4">

          <div className="space-y-3">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input
                id="firstName"
                type="text"
                placeholder="Enter your first name"
                className="w-full px-4 py-2 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
                required />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input
                id="lastName"
                type="text"
                placeholder="Enter your last name"
                className="w-full px-4 py-2 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
                required />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
                required />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
                required />
            </div>
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-1"
              >Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Enter your confirm password"
                className="w-full px-4 py-2 border
           border-gray-300 rounded-lg focus:ring-2
            focus:ring-blue-500 focus:border-transparent outline-none transition"
                required />
            </div>
          </div>
          <div>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold
         hover:bg-blue-700 transition-all shadow-md">Register</button>
          </div>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Already have an account?{' '}

          <Link to="/login" className="text-blue-600 font-bold hover:underline">Login</Link>
          <div className="mt-1">
            <Link to="/" className="text-blue-600 font-bold hover:underline text-sm">Home</Link>
          </div>

        </p>

      </div>

    </div>
  )
}
