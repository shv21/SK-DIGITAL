import { useId, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { LineReveal } from './MotionPrimitives';

export default function NewsletterSection() {
  const inputId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setMessage(data.message || 'Unable to subscribe right now.');
        return;
      }
      setStatus('success');
      setMessage(data.message || 'Subscribed! Thank you for staying connected.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again later.');
    }
  };

  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <LineReveal className="mb-12" />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Updates
            </span>
            <h2
              id="newsletter-heading"
              className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
            >
              Stay Connected.
            </h2>
            <p className="max-w-md text-base text-slate-600 sm:text-lg">
              Get useful ideas about technology, websites and digital growth.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor={inputId} className="sr-only">
                  Email address
                </label>
                <input
                  id={inputId}
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  className="min-h-[52px] flex-1 rounded-full border border-slate-300 bg-[#F5F7FB] px-6 py-3 text-base text-[#0B1730] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#0B1730] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Joining...</span>
                    </>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="min-h-[20px]">
                {status === 'success' && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{message}</span>
                  </p>
                )}
                {status === 'error' && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{message}</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
