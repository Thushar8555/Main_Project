import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { updateProfileAPI } from '../../../Services/allAPI'

function Edit() {
    const navigate = useNavigate()

    const [userData, setUserData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const [preview, setPreview] = useState("")
    const [profileFile, setProfileFile] = useState("")

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"))
        if (user) {
            setUserData({
                username: user.username || "",
                email: user.email || "",
                password: "",
                confirmPassword: ""
            })
            if (user.picture) {
                setPreview(`http://localhost:3000/uploads/${user.picture}`)
            }
        }
    }, [])

    useEffect(() => {
        if (profileFile) {
            const objectUrl = URL.createObjectURL(profileFile)
            setPreview(objectUrl)
            return () => URL.revokeObjectURL(objectUrl)
        }
    }, [profileFile])

    const handleUpdate = async () => {
        const { username, email, password, confirmPassword } = userData

        if (!username || !email) {
            toast.warning("Please fill the form")
            return
        }

        if (password && password !== confirmPassword) {
            toast.error("Passwords do not match")
            return
        }

        const token = sessionStorage.getItem("token")
        if (token) {
            const reqHeader = {
                "Content-Type": "multipart/form-data",
                "Authorization": `Bearer ${token}`
            }
            const reqBody = new FormData()
            reqBody.append("username", username)
            reqBody.append("email", email)

            if (password) {
                reqBody.append("password", password)
            }

            if (profileFile) {
                reqBody.append("picture", profileFile)
            }

            try {
                const result = await updateProfileAPI(reqBody, reqHeader)
                if (result.status === 200) {
                    sessionStorage.setItem("user", JSON.stringify(result.data))
                    toast.success("Profile updated successfully")
                    setTimeout(() => {
                        navigate('/profile')
                    }, 1500)
                } else {
                    toast.error("Update failed. Please try again.")
                }
            } catch (err) {
                console.log(err)
                toast.error("Something went wrong")
            }
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">

            {/* Modal Card */}
            <div className="relative bg-[#0f172a] w-full max-w-xl rounded-3xl border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.15)] overflow-hidden">

                {/* Header Section */}
                <div className="px-8 pt-8 pb-4 flex justify-between items-start border-b border-white/5">
                    <div>
                        <h3 className="text-3xl font-bold text-white">Edit <span className="text-blue-500">Profile</span></h3>
                        <p className="text-slate-400 text-sm mt-1">Refine your digital identity</p>
                    </div>
                    <Link to='/profile'>
                        <button className="p-2 bg-slate-800/50 hover:bg-red-500/20 text-slate-400 hover:text-red-500 rounded-xl transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </Link>
                </div>

                <div className="px-8 py-8">
                    {/* Upload */}
                    <div className="flex flex-col items-center justify-center mb-8">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                            <img
                                src={preview ? preview : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                                className="relative w-28 h-28 rounded-full object-cover border-4 border-[#0f172a] shadow-2xl"
                                alt="Avatar"
                            />
                            <label className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full text-white shadow-lg cursor-pointer hover:bg-blue-500 transition-all border-2 border-[#0f172a]">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                                </svg>
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) => setProfileFile(e.target.files[0])}
                                />
                            </label>
                        </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col">
                                <label className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 ml-1">Username</label>
                                <input
                                    type="text"
                                    value={userData.username}
                                    onChange={(e) => setUserData({ ...userData, username: e.target.value })}
                                    className="w-full px-5 py-3 bg-slate-900/50 border border-white/10 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-slate-600"
                                    placeholder="Enter username"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                                <input
                                    type="email"
                                    value={userData.email}
                                    onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                    className="w-full px-5 py-3 bg-slate-900/50 border border-white/10 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-slate-600"
                                    placeholder="Enter email"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col">
                                <label className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 ml-1">New Password</label>
                                <input
                                    type="password"
                                    value={userData.password}
                                    onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                                    className="w-full px-5 py-3 bg-slate-900/50 border border-white/10 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-slate-600"
                                    placeholder="••••••••"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 ml-1">Confirm Password</label>
                                <input
                                    type="password"
                                    value={userData.confirmPassword}
                                    onChange={(e) => setUserData({ ...userData, confirmPassword: e.target.value })}
                                    className="w-full px-5 py-3 bg-slate-900/50 border border-white/10 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-slate-600"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="mt-10 flex gap-4">
                        <Link to='/profile' className="flex-1">
                            <button className="w-full py-4 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-all border border-white/5">
                                Cancel
                            </button>
                        </Link>
                        <button
                            onClick={handleUpdate}
                            className="flex-[2] py-4 bg-blue-600 text-white rounded-xl font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:shadow-blue-500/50 active:scale-95 transition-all"
                        >
                            Update Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Edit