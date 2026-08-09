import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaChair, FaTicketAlt } from 'react-icons/fa';
import axiosInstance from '../Services/axiosInstance';
import { useAuth } from '../context/AuthContext';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const takenSeats = new Set(['A3', 'A4', 'B7', 'C5', 'D2', 'D3', 'E9', 'F1']);

export default function MockSeatSelectionPage() {
  const { id, showId } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const label = useMemo(() => decodeURIComponent(showId).replace(/-/g, ' '), [showId]);
  const toggleSeat = (seat) => {
    if (takenSeats.has(seat)) return;
    setSelectedSeats(current => current.includes(seat) ? current.filter(item => item !== seat) : [...current, seat]);
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.contains(script) && document.body.removeChild(script);
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem('mockSeatSelection');
    if (!saved) return;
    try {
      const selection = JSON.parse(saved);
      if (selection.id === id && selection.showId === showId) setSelectedSeats(selection.selectedSeats || []);
    } catch { sessionStorage.removeItem('mockSeatSelection'); }
  }, [id, showId]);

  const continueBooking = async () => {
    if (!isLoggedIn) {
      sessionStorage.setItem('mockSeatSelection', JSON.stringify({ id, showId, selectedSeats }));
      navigate('/login', { state: { returnTo: `/movies/book-tickets/${id}/mock/${encodeURIComponent(showId)}` } });
      return;
    }
    if (!window.Razorpay) { setError('Razorpay is still loading. Please try again in a moment.'); return; }
    try {
      setProcessing(true); setError('');
      const orderResponse = await axiosInstance.post('/payment/create-order', { amount: 1 });
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderResponse.data.order.amount,
        currency: 'INR', name: 'Movie Square', description: `Demo booking: ${selectedSeats.join(', ')}`,
        order_id: orderResponse.data.order.id,
        prefill: { name: user?.name || '', email: user?.email || '', contact: user?.phone || '' },
        theme: { color: '#f05454' },
        handler: () => { sessionStorage.removeItem('mockSeatSelection'); alert('Demo payment completed. No real booking was created.'); },
        modal: { ondismiss: () => setProcessing(false) },
      };
      new window.Razorpay(options).open();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not start Razorpay checkout.');
      setProcessing(false);
    }
  };

  return <main className="min-h-screen bg-dark-primary px-4 py-8 text-dark-text md:px-8">
    <div className="mx-auto max-w-4xl">
      <Link to={`/movies/book-tickets/${id}`} className="inline-flex items-center gap-2 text-sm text-dark-text/70 transition hover:text-dark-accent"><FaArrowLeft /> Back to showtimes</Link>
      <div className="mt-6 rounded-3xl border border-white/10 bg-dark-secondary/35 p-5 shadow-2xl md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-dark-accent">Demo booking</p><h1 className="mt-1 text-3xl font-black">Choose your seats</h1><p className="mt-2 text-sm text-dark-text/60">{label}</p></div><div className="rounded-xl bg-dark-primary px-4 py-3 text-right"><p className="text-xs text-dark-text/55">Selected</p><p className="font-bold">{selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''}</p></div></div>
        <div className="mx-auto mt-12 max-w-xl"><div className="mb-10 rounded-b-[50%] border-t-4 border-dark-accent pt-3 text-center text-xs tracking-[.35em] text-dark-text/55">SCREEN</div>
          <div className="space-y-3">{ROWS.map(row => <div key={row} className="flex items-center justify-center gap-2"><span className="w-5 text-xs text-dark-text/50">{row}</span>{Array.from({ length: 10 }, (_, index) => {
            const seat = `${row}${index + 1}`; const isTaken = takenSeats.has(seat); const isSelected = selectedSeats.includes(seat);
            return <button key={seat} disabled={isTaken} onClick={() => toggleSeat(seat)} aria-label={`Seat ${seat}${isTaken ? ', occupied' : ''}`} className={`flex h-8 w-8 items-center justify-center rounded-md text-xs transition sm:h-10 sm:w-10 ${isTaken ? 'cursor-not-allowed bg-white/10 text-dark-text/25' : isSelected ? 'bg-dark-accent text-white shadow-lg shadow-dark-accent/30' : 'border border-dark-text/45 text-dark-text hover:border-dark-accent hover:text-dark-accent'}`}><FaChair /></button>;
          })}</div>)}</div>
          <div className="mt-8 flex flex-wrap justify-center gap-5 text-xs text-dark-text/65"><span><i className="mr-2 inline-block h-3 w-3 rounded border border-dark-text/45" />Available</span><span><i className="mr-2 inline-block h-3 w-3 rounded bg-dark-accent" />Selected</span><span><i className="mr-2 inline-block h-3 w-3 rounded bg-white/10" />Occupied</span></div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row"><div><p className="text-sm text-dark-text/60">Your seats</p><p className="font-bold">{selectedSeats.length ? selectedSeats.join(', ') : 'None selected'}</p>{error && <p className="mt-2 text-sm text-red-300">{error}</p>}</div><button onClick={continueBooking} disabled={!selectedSeats.length || processing} className="inline-flex items-center gap-2 rounded-xl bg-dark-accent px-6 py-3 font-bold transition enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"><FaTicketAlt /> {processing ? 'Opening payment…' : isLoggedIn ? 'Continue to payment' : 'Login to continue'}</button></div>
      </div>
    </div>
  </main>;
}
