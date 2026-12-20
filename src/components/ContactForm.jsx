import { useId, useRef, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { SERVICES } from '../data/services';
import { BRAND_CONFIG } from '../config/brand';

const BUDGET_OPTIONS = [
  'Not decided yet / Need guidance',
  'Under ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000+',
];

const INITIAL_VALUES = {
  fullName: '',
  businessName: '',
  phone: '',
  email: '',
  service: '',
  budget: '',
  description: '',
  website_url_honeypot: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'phone': {
      if (!trimmed) return 'Please enter your phone or WhatsApp number.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return 'Please enter a valid 10 to 15 digit phone number.';
      }
      return '';
    }
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    case 'service':
      if (!trimmed) return 'Please select the service you need.';
      return '';
    case 'description':
      if (!trimmed) return 'Please briefly describe your project or goals.';
      if (trimmed.length < 15) {
        return 'Please share at least 15 characters about your requirements.';
      }
      return '';
    default:
      return '';
  }
}

function buildEnquiryMessage(values) {
  const lines = [
    'Hi Shubham, I would like to discuss a project.',
    '',
    `*Name:* ${values.fullName.trim()}`,
  ];
  const business = values.businessName.trim();
  if (business) lines.push(`*Business:* ${business}`);
  lines.push(`*Phone / WhatsApp:* ${values.phone.trim()}`);
  lines.push(`*Email:* ${values.email.trim()}`);
  lines.push(`*Service:* ${values.service}`);
  const budget = values.budget.trim();
  if (budget) lines.push(`*Budget:* ${budget}`);
  lines.push('', '*Project Details:*', values.description.trim());
  return lines.join('\n');
}

export default function ContactForm({ defaultService = '' }) {
  const formId = useId();
  const [values, setValues] = useState({
    ...INITIAL_VALUES,
    service: defaultService,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | success
  const [serverMessage, setServerMessage] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const lastSubmittedRef = useRef('');
  const lastUrlRef = useRef('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Silently ignore bots that fill the hidden honeypot field.
    if (values.website_url_honeypot.trim()) return;

    const requiredFields = ['fullName', 'phone', 'email', 'service', 'description'];
    const nextErrors = {};
    const nextTouched = {};

    for (const field of requiredFields) {
      nextTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = requiredFields.find((f) => nextErrors[f]);
      const el = document.getElementById(`${formId}-${firstInvalid}`);
      el?.focus();
      return;
    }

    const fingerprint = JSON.stringify({
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      service: values.service,
      description: values.description.trim(),
    });

    // Same enquiry clicked twice — reopen the same WhatsApp chat instead of duplicating.
    if (lastSubmittedRef.current === fingerprint && lastUrlRef.current) {
      window.open(lastUrlRef.current, '_blank', 'noopener,noreferrer');
      return;
    }

    const message = buildEnquiryMessage(values);
    const url = BRAND_CONFIG.getWhatsAppUrl(message);

    lastSubmittedRef.current = fingerprint;
    lastUrlRef.current = url;
    setWhatsappUrl(url);
    setStatus('success');
    setValues({ ...INITIAL_VALUES, service: defaultService });
    setTouched({});
    setErrors({});
    setServerMessage(
      'Opening WhatsApp with your enquiry details. If the chat did not open automatically, tap the button below to send it.'
    );

    // Open WhatsApp with the enquiry pre-filled (triggered directly by the submit click).
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputBaseClass =
    'w-full rounded-none border-0 border-b border-slate-300 bg-transparent px-0 py-3 text-base text-[#172033] transition-colors placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-0';

  const getFieldClass = (name) =>
    `${inputBaseClass} ${
      touched[name] && errors[name]
        ? 'border-red-500 focus:border-red-600'
        : 'border-slate-300 focus:border-[#2563EB]'
    }`;

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Honeypot spam trap — hidden from users and assistive tech */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={`${formId}-hp`}>Leave this field blank</label>
          <input
            id={`${formId}-hp`}
            type="text"
            name="website_url_honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={values.website_url_honeypot}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formId}-fullName`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Full Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-fullName`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.fullName && errors.fullName)}
              aria-describedby={errors.fullName ? `${formId}-fullName-err` : undefined}
              className={getFieldClass('fullName')}
            />
            {touched.fullName && errors.fullName && (
              <p id={`${formId}-fullName-err`} className="mt-1.5 text-xs font-medium text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-businessName`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Business Name <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </label>
            <input
              id={`${formId}-businessName`}
              name="businessName"
              type="text"
              autoComplete="organization"
              placeholder="Your company or brand"
              value={values.businessName}
              onChange={handleChange}
              className={getFieldClass('businessName')}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formId}-phone`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Phone / WhatsApp <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="+91 98XXXXXXXX"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.phone && errors.phone)}
              aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
              className={getFieldClass('phone')}
            />
            {touched.phone && errors.phone && (
              <p id={`${formId}-phone-err`} className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-email`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Email Address <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={errors.email ? `${formId}-email-err` : undefined}
              className={getFieldClass('email')}
            />
            {touched.email && errors.email && (
              <p id={`${formId}-email-err`} className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formId}-service`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Required Service <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id={`${formId}-service`}
              name="service"
              required
              value={values.service}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.service && errors.service)}
              aria-describedby={errors.service ? `${formId}-service-err` : undefined}
              className={getFieldClass('service')}
            >
              <option value="">Select a service...</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Multiple Services / Custom Consultation">
                Multiple Services / Custom Consultation
              </option>
            </select>
            {touched.service && errors.service && (
              <p id={`${formId}-service-err`} className="mt-1.5 text-xs font-medium text-red-600">
                {errors.service}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-budget`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Estimated Budget <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </label>
            <select
              id={`${formId}-budget`}
              name="budget"
              value={values.budget}
              onChange={handleChange}
              className={getFieldClass('budget')}
            >
              <option value="">Select budget range...</option>
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={`${formId}-description`}
            className="mb-1.5 block text-sm font-semibold text-[#0B1730]"
          >
            Project Description <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${formId}-description`}
            name="description"
            rows={4}
            required
            placeholder="Share your business goals, key features needed, or any reference websites..."
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.description && errors.description)}
            aria-describedby={errors.description ? `${formId}-description-err` : undefined}
            className={getFieldClass('description')}
          />
          {touched.description && errors.description && (
            <p id={`${formId}-description-err`} className="mt-1.5 text-xs font-medium text-red-600">
              {errors.description}
            </p>
          )}
        </div>

        <div aria-live="polite">
          {status === 'success' && (
            <div className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <p>{serverMessage}</p>
              </div>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#128C7E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0e7566]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0B1730] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2563EB]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Enquiry on WhatsApp
          </button>

          <a
            href={BRAND_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            WhatsApp Us
          </a>

          <a
            href={BRAND_CONFIG.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <Phone className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            Call Now
          </a>

          <a
            href={BRAND_CONFIG.emailHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            Email Us
          </a>
        </div>
      </form>
    </div>
  );
}
