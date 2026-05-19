import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerAPI, loginAPI, googleLoginAPI } from '../../Services/allAPI';
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth() {
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [userDetails, setUserDetails] = useState({
        username: "", email: "", password: ""
    });

    const navigate = useNavigate();

    const toggleMode = () => {
        setIsRegisterMode(!isRegisterMode);
        setUserDetails({ username: "", email: "", password: "" });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const { username, email, password } = userDetails;
        if (!username || !email || !password) {
            toast.info("Please fill the form completely");
            return;
        }
        try {
            const result = await registerAPI(userDetails);
            if (result.status === 200) {
                toast.success("Successfully registered! Please login.");
                setIsRegisterMode(false);
            } else {
                toast.warn(result.response?.data || "Registration failed");
            }
        } catch (err) {
            console.error("Register Error:", err);
            toast.error("An error occurred during registration");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const { email, password } = userDetails;
        if (!email || !password) {
            toast.info("Please enter email and password");
            return;
        }
        try {
            const result = await loginAPI({ email, password });
            if (result.status === 200) {
                toast.success("Login Successful");
                sessionStorage.setItem("user", JSON.stringify(result.data.user));
                sessionStorage.setItem("token", result.data.token);
                setTimeout(() => {
                    if (result.data.user.role === "admin") {
                        navigate('/admin-control');
                    } else {
                        navigate('/');
                    }
                }, 2000);
            } else {
                toast.error("Invalid Email or Password");
            }
        } catch (err) {
            console.error("Login Error:", err);
            toast.error("An error occurred during login");
        }
    };

    const handleGoogleLogin = async (credentialResponse) => {
        try {
            const decode = jwtDecode(credentialResponse.credential);
            const result = await googleLoginAPI({
                email: decode.email,
                password: 'googlepassword',
                username: decode.name,
                picture: decode.picture
            });

            if (result.status === 200) {
                toast.success("User logged in successfully");
                sessionStorage.setItem("token", result.data.token);
                sessionStorage.setItem("user", JSON.stringify(result.data.user));
                setTimeout(() => {
                    if (result.data.user.role === "admin") {
                        navigate('/admin-control');
                    } else {
                        navigate('/');
                    }
                }, 2000);
            } else {
                toast.error("Something went wrong");
            }
        } catch (error) {
            console.error("Google Login Error:", error);
            toast.error("An error occurred during login");
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-950 font-sans text-slate-200">
            {/* Left Side */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000"
                    alt="Property"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-20">
                    <div className="max-w-md">
                        <h1 className="text-6xl font-black tracking-tighter mb-6 text-white">
                            {isRegisterMode ? "The Future is Blue." : "Welcome Back."}
                        </h1>
                        <p className="text-xl text-blue-400 font-light leading-relaxed">
                            {isRegisterMode
                                ? "Join the elite network of property seekers. Modern tools for a modern era."
                                : "Your curated collection of premium real estate is just a click away."}
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-slate-950">
                <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-2xl">
                    <div className="mb-10">
                        <h2 className="text-4xl font-bold text-white tracking-tight">
                            {isRegisterMode ? "Create Account" : "Sign In"}
                        </h2>
                        <p className="text-slate-400 mt-3 font-medium">
                            {isRegisterMode ? "Start your journey with us today." : "Welcome back to the portal."}
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={isRegisterMode ? handleRegister : handleLogin}>
                        {isRegisterMode && (
                            <div className="group">
                                <label className="block text-xs font-bold text-blue-500 uppercase tracking-[0.2em] mb-2 ml-1">Username</label>
                                <input
                                    value={userDetails.username}
                                    onChange={e => setUserDetails({ ...userDetails, username: e.target.value })}
                                    type="text"
                                    className="w-full p-4 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:bg-slate-800 outline-none transition-all duration-300 text-white placeholder:text-slate-600"
                                    placeholder="yourname"
                                />
                            </div>
                        )}

                        <div className="group">
                            <label className="block text-xs font-bold text-blue-500 uppercase tracking-[0.2em] mb-2 ml-1">Email Address</label>
                            <input
                                value={userDetails.email}
                                onChange={e => setUserDetails({ ...userDetails, email: e.target.value })}
                                type="email"
                                className="w-full p-4 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:bg-slate-800 outline-none transition-all duration-300 text-white placeholder:text-slate-600"
                                placeholder="name@domain.com"
                            />
                        </div>

                        <div className="group">
                            <label className="block text-xs font-bold text-blue-500 uppercase tracking-[0.2em] mb-2 ml-1">Password</label>
                            <input
                                value={userDetails.password}
                                onChange={e => setUserDetails({ ...userDetails, password: e.target.value })}
                                type="password"
                                className="w-full p-4 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:bg-slate-800 outline-none transition-all duration-300 text-white placeholder:text-slate-600"
                                placeholder="••••••••"
                            />
                        </div>

                        {!isRegisterMode && (
                            <div className="flex justify-end">
                                <button type="button" className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                                    Forgot Password?
                                </button>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all transform active:scale-[0.98] mt-4"
                        >
                            {isRegisterMode ? "Create Account" : "Access Account"}
                        </button>

                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-800"></span></div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-slate-900 px-4 text-slate-500 font-semibold tracking-widest">Or Secure Login</span>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <div className="w-full [&>div]:!flex [&>div]:!justify-center [&>div]:!rounded-xl overflow-hidden">
                                <GoogleLogin
                                    onSuccess={credentialResponse => handleGoogleLogin(credentialResponse)}
                                    onError={() => console.log('Login Failed')}
                                    theme="filled_blue"
                                    shape="pill"
                                />
                            </div>
                        </div>

                        <div className="mt-10 text-center">
                            <p className="text-slate-400 font-medium">
                                {isRegisterMode ? "Already a member?" : "New to the platform?"}
                                <button
                                    type="button"
                                    onClick={toggleMode}
                                    className="text-blue-500 font-bold hover:text-blue-400 ml-2 border-b border-blue-500/30 hover:border-blue-400 transition-all"
                                >
                                    {isRegisterMode ? "Sign In" : "Register Now"}
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} theme="dark" />
        </div>
    );
}

export default Auth;