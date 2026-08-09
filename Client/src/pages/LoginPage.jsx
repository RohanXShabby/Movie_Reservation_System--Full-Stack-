import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowRight, FaEnvelope, FaEye, FaEyeSlash, FaLock, FaTicketAlt } from "react-icons/fa";
import axiosInstance from "../Services/axiosInstance";
import { useAuth } from "../context/AuthContext";

const LoginPage = ({ className = "" }) => {
  const { refreshAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true); setError("");
    try {
      const response = await axiosInstance.post("/userlogin", formData);
      if (!response.data?.token) throw new Error("No token received");
      localStorage.setItem("token", response.data.token);
      axiosInstance.defaults.headers.common.Authorization = `Bearer ${response.data.token}`;
      await refreshAuth();
      navigate(location.state?.returnTo || "/account", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Email or password is incorrect. Please try again.");
    } finally { setLoading(false); }
  };

  return <main className={`min-h-screen bg-dark-primary px-4 py-8 text-dark-text md:py-12 ${className}`}>
    <div className="mx-auto grid min-h-[620px] max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-dark-secondary/30 shadow-2xl lg:grid-cols-[.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-dark-secondary p-12 lg:block">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-dark-accent/25 blur-3xl" />
        <div className="relative flex h-full flex-col justify-between"><div><div className="flex items-center gap-3 text-2xl font-black"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-dark-accent"><FaTicketAlt /></span>Movie <span className="text-dark-accent">Square</span></div><p className="mt-16 text-4xl font-black leading-tight">Your next great movie night starts here.</p><p className="mt-5 max-w-sm leading-7 text-dark-text/65">Book your favourite films, pick the perfect seats and keep every ticket in one place.</p></div><p className="text-sm text-dark-text/45">Discover. Book. Enjoy.</p></div>
      </aside>
      <section className="flex items-center justify-center p-6 sm:p-12"><div className="w-full max-w-md">
        <p className="text-sm font-bold uppercase tracking-[.18em] text-dark-accent">Welcome back</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">Sign in to your account</h1><p className="mt-3 text-sm text-dark-text/60">Continue your movie journey with Movie Square.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold">Email address<div className="relative mt-2"><FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-text/45" /><input required type="email" name="email" autoComplete="email" value={formData.email} onChange={event => setFormData({ ...formData, email: event.target.value })} placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-dark-primary py-3 pl-11 pr-4 outline-none transition focus:border-dark-accent focus:ring-2 focus:ring-dark-accent/20" /></div></label>
          <label className="block text-sm font-semibold">Password<div className="relative mt-2"><FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-text/45" /><input required type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" value={formData.password} onChange={event => setFormData({ ...formData, password: event.target.value })} placeholder="Enter your password" className="w-full rounded-xl border border-white/10 bg-dark-primary py-3 pl-11 pr-12 outline-none transition focus:border-dark-accent focus:ring-2 focus:ring-dark-accent/20" /><button type="button" aria-label="Show or hide password" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-text/60 hover:text-dark-accent">{showPassword ? <FaEyeSlash /> : <FaEye />}</button></div></label>
          <div className="flex justify-end"><Link to="/emailforotp" className="text-sm font-semibold text-dark-accent hover:underline">Forgot password?</Link></div>
          {error && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-dark-accent py-3.5 font-bold transition hover:bg-dark-accent/85 disabled:opacity-50">{loading ? "Signing in…" : <>Sign in <FaArrowRight /></>}</button>
        </form>
        <p className="mt-8 text-center text-sm text-dark-text/65">Don’t have an account? <Link to="/register" className="font-bold text-dark-accent hover:underline">Create one</Link></p>
      </div></section>
    </div>
  </main>;
};

export default LoginPage;
