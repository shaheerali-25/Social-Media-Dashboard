import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  registerUser,
  clearError,
} from "../features/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { Loader, Eye, EyeOff } from "lucide-react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const {
    loading,
    error,
    isAuthenticated,
    registerSuccess,
  } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
    return () => {
      dispatch(clearError());
    };
  }, [isAuthenticated, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser(formData));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900 via-gray-900 to-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-purple-600/30 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />

      <div className="max-w-md w-full backdrop-blur-xl bg-white/30 border border-white/20 rounded-3xl shadow-2xl p-8 relative z-10 transition-all hover:bg-white/40">
        <h2 className="text-4xl font-black text-center mb-2 text-gray-900 tracking-tight">
          {registerSuccess ? "Welcome!" : "Join Us"}
        </h2>
        <p className="text-gray-700 text-center mb-8 font-medium">
          {registerSuccess
            ? "Your journey begins here"
            : "Create your social universe"}
        </p>

        {registerSuccess ? (
          <div className="text-center animate-fade-in">
            <div className="mb-8 p-6 bg-green-500/20 border border-green-500/50 text-green-300 rounded-2xl backdrop-blur-sm">
              <p className="font-bold text-lg">✨ Account Created Successfully!</p>
            </div>
            <Link
              to="/login"
              className="inline-block w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-violet-500/50 hover:scale-[1.02] active:scale-95"
            >
              Log In Now
            </Link>
          </div>
        ) : (
          <div className="animate-fade-in">
            {error && (
              <div className="bg-red-200 border border-red-300 text-gray-900 p-4 rounded-2xl mb-6 text-sm font-bold text-center">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-5">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-2xl border border-white/10 bg-black/40 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:bg-black/60 outline-none transition-all font-medium"
                />
                <input
                  type="text"
                  required
                  placeholder="Username"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-2xl border border-white/10 bg-black/40 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:bg-black/60 outline-none transition-all font-medium"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-2xl border border-white/10 bg-black/40 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:bg-black/60 outline-none transition-all font-medium"
                />
                <div className="relative group/pass">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-2xl border border-white/10 bg-black/40 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:bg-black/60 outline-none transition-all font-medium pr-14"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-white transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-violet-500/50 hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex justify-center items-center"
              >
                {loading ? <Loader className="animate-spin" /> : "Sign Up"}
              </button>
            </form>

            <p className="mt-8 text-center text-gray-700 font-medium">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-gray-900 hover:text-violet-700 transition-colors font-bold underline decoration-violet-500 decoration-2 underline-offset-4"
              >
                Sign In
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;
