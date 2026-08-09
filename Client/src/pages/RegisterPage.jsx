import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUserPlus } from "react-icons/fa";
import axiosInstance from "../Services/axiosInstance";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const [showPassword, setShowPassword] = useState(false);
  const passwordValid = (password) => password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password) && /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const updateField = (event) => { setFormData({ ...formData, [event.target.name]: event.target.value }); setError(""); };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!passwordValid(formData.password)) return setError("Use 8+ characters with an uppercase letter, number and special character.");
    setLoading(true);
    try { await axiosInstance.post("/register", formData); navigate("/checkmail"); }
    catch (requestError) { setError(requestError.response?.data?.message?.includes("duplicate key") ? "An account already uses this email. Please sign in instead." : requestError.response?.data?.message || "Registration failed. Please try again."); }
    finally { setLoading(false); }
  };
  return <main className="min-h-screen bg-dark-primary px-4 py-8 text-dark-text md:py-12"><div className="mx-auto flex min-h-[620px] max-w-xl items-center rounded-3xl border border-white/10 bg-dark-secondary/30 p-6 shadow-2xl sm:p-12"><div className="w-full"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-dark-accent text-xl"><FaUserPlus /></div><p className="mt-7 text-sm font-bold uppercase tracking-[.18em] text-dark-accent">Join Movie Square</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">Create your account</h1><p className="mt-3 text-sm text-dark-text/60">Save bookings, select seats faster and never lose a ticket.</p><form onSubmit={handleSubmit} className="mt-8 space-y-5"><label className="block text-sm font-semibold">Full name<input required type="text" name="name" autoComplete="name" value={formData.name} onChange={updateField} placeholder="Your name" className="mt-2 w-full rounded-xl border border-white/10 bg-dark-primary px-4 py-3 outline-none transition focus:border-dark-accent focus:ring-2 focus:ring-dark-accent/20" /></label><label className="block text-sm font-semibold">Email address<div className="relative mt-2"><FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-text/45" /><input required type="email" name="email" autoComplete="email" value={formData.email} onChange={updateField} placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-dark-primary py-3 pl-11 pr-4 outline-none transition focus:border-dark-accent focus:ring-2 focus:ring-dark-accent/20" /></div></label><label className="block text-sm font-semibold">Password<div className="relative mt-2"><FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-text/45" /><input required type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" value={formData.password} onChange={updateField} placeholder="Create a strong password" className="w-full rounded-xl border border-white/10 bg-dark-primary py-3 pl-11 pr-12 outline-none transition focus:border-dark-accent focus:ring-2 focus:ring-dark-accent/20" /><button type="button" aria-label="Show or hide password" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-text/60 hover:text-dark-accent">{showPassword ? <FaEyeSlash /> : <FaEye />}</button></div><span className="mt-2 block text-xs font-normal text-dark-text/50">8+ characters, uppercase, number and special character.</span></label>{error && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}<button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-dark-accent py-3.5 font-bold transition hover:bg-dark-accent/85 disabled:opacity-50">{loading ? "Creating account…" : <>Create account <FaArrowRight /></>}</button></form><p className="mt-8 text-center text-sm text-dark-text/65">Already have an account? <Link to="/login" className="font-bold text-dark-accent hover:underline">Sign in</Link></p></div></div></main>;
};

export default RegisterPage;
