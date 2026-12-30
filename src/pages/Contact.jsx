import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Send,
  User,
  Building2,
  Zap,
  Bell,
  ExternalLink,
  BadgeIndianRupee,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Button from '../components/common/Button';
import { submitEnquiry } from '../services/api';
import { contactInfo as staticContactInfo } from '../data/releases';
import { useSiteContent } from '../context/SiteContentContext';

const enquiryMap = {
  demo: 'Demo',
  pricing: 'Pricing',
  sales: 'Sales',
  support: 'Technical support',
  other: 'Other',
};

const propertyTypes = [
  { label: 'Hotel', value: 'Hotel', icon: Building2 },
];

const purposeOptions = [
  { label: 'Schedule Live Demo', value: 'Demo', icon: Bell },
  { label: 'Request Quote', value: 'Pricing', icon: BadgeIndianRupee },
  { label: 'General Enquiry', value: 'Sales', icon: Mail },
];

const enquiryTypeOptions = [
  'Demo',
  'Pricing',
  'Sales',
  'Technical support',
  'Other',
];

export default function Contact({ previewContactData = null } = {}) {
  const { getPage } = useSiteContent();
  const contactPage = getPage('contact-info');
  const contactData = previewContactData || contactPage?.data || {};
  const contactInfo = {
    ...staticContactInfo,
    ...(contactData.phone ? { phone: contactData.phone } : {}),
    ...(contactData.salesEmail ? { salesEmail: contactData.salesEmail } : {}),
    ...(contactData.infoEmail ? { infoEmail: contactData.infoEmail } : {}),
    ...(contactData.address ? { address: contactData.address } : {}),
    ...(contactData.workingHours ? { workingHours: contactData.workingHours } : {}),
    ...(contactData.responseExpectation ? { responseExpectation: contactData.responseExpectation } : {}),
  };

  useDocumentTitle(
    previewContactData ? undefined : 'Contact & Demo Request',
    previewContactData
      ? undefined
      : 'Request a live demo, ask about hotel pricing, or get in touch with the Aajaika team.'
  );

  const [searchParams] = useSearchParams();
  const initialEnquiry = enquiryMap[searchParams.get('enquiry')] || 'Demo';
  const planParam = searchParams.get('plan');

  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    businessType: 'Hotel',
    enquiryType: initialEnquiry,
    message: planParam ? `Interested in the ${planParam} package.` : '',
    consent: false,
    website: '',
  });

  useEffect(() => {
    const paramEnquiry = enquiryMap[searchParams.get('enquiry')];
    if (paramEnquiry) {
      setForm((prev) => ({ ...prev, enquiryType: paramEnquiry }));
    }
  }, [searchParams]);

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '', refId: '' });

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description (at least 10 characters).';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm you agree to our Privacy Policy.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus({ state: 'submitting', message: '', refId: '' });

    try {
      const result = await submitEnquiry(form);
      setStatus({
        state: 'success',
        message:
          'Thank you for reaching out. Your enquiry has been recorded and our team will respond soon.',
        refId: result.referenceId || '',
      });
      setForm({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        businessType: 'Hotel',
        enquiryType: 'Product demo',
        message: '',
        consent: false,
        website: '',
      });
    } catch (err) {
      setStatus({
        state: 'error',
        message: err.message || 'Something went wrong while submitting your request.',
        refId: '',
      });
    }
  };

  const updateField = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const submitLabel =
    form.enquiryType === 'Demo' || form.enquiryType === 'Product demo'
      ? 'Schedule My Demo & Submit Enquiry'
      : form.enquiryType === 'Pricing'
        ? 'Request Tailored Quote'
        : 'Submit Enquiry';

  return (
    <div className="relative overflow-hidden bg-[#FBF7F0] pb-16 sm:pb-20">
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(180, 83, 9, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(180, 83, 9, 0.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Full-Screen / Full-Bleed Animated Contact Hero Banner */}
      <section
        className="relative w-full overflow-hidden border-b border-[#E6DDD0] bg-cover bg-center bg-no-repeat py-14 sm:py-20"
        style={{ backgroundImage: "url('/images/contact-hero-bg.svg')" }}
      >
        {/* Animated Ambient Glow Orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -16, 0], scale: [1, 1.08, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-16 top-8 h-64 w-64 rounded-full bg-[#F59E0B]/25 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 16, 0], scale: [1, 1.1, 1], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-16 bottom-4 h-64 w-64 rounded-full bg-[#EA580C]/20 blur-3xl"
        />

        {/* Subtle Rotating Orbital Ring Behind Center Headline */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full border border-dashed border-[#D97706]/20"
        />

        {/* Floating Sparkling Amber Particles */}
        {[
          { top: '22%', left: '28%', delay: 0 },
          { top: '72%', left: '32%', delay: 1.2 },
          { top: '26%', right: '28%', delay: 0.6 },
          { top: '68%', right: '31%', delay: 1.8 },
        ].map((dot, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            style={{ top: dot.top, left: dot.left, right: dot.right }}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.85, 0.25], scale: [0.9, 1.25, 0.9] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: dot.delay }}
            className="pointer-events-none hidden md:block absolute h-2 w-2 rounded-full bg-[#F59E0B] shadow-[0_0_10px_#F59E0B]"
          />
        ))}

        <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
            {/* Left Floating Animated 3D Hotel Lounge Illustration */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="hidden md:flex md:col-span-3 flex-col items-center relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-1, 1, -1] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <img
                  src={contactData.leftImage || '/images/about/about-serve-hotels.png'}
                  alt="Aajaika Boutique Hotel Reception"
                  className="w-36 lg:w-56 xl:w-64 h-auto object-contain drop-shadow-[0_18px_28px_rgba(67,20,7,0.18)]"
                />
              </motion.div>
            </motion.div>

            {/* Centered Animated Editorial Header */}
            <div className="md:col-span-6 mx-auto max-w-2xl text-center space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="inline-flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#9A3412]">
                    {contactData.eyebrow || 'HOTEL SOFTWARE SUITE • GET IN TOUCH'}
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#231710] font-display leading-[1.1]"
              >
                {contactData.heroTitle || "Let's Build Your Property's"}{' '}
                <span className="bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#EA580C] bg-clip-text text-transparent">
                  {contactData.heroTitleAccent || 'Future'}
                </span>
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-[#7C2D12] via-[#D97706] to-[#F59E0B]"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="mx-auto max-w-xl text-sm sm:text-base text-[#57534E] leading-relaxed"
              >
                {contactData.heroSubtitle ||
                  "Connect with our team to schedule a live Aajaika demo, request hotel pricing, or discuss your property's counter setup."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.28 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D6D3D1] bg-[#FFFFFF]/95 px-4 py-1.5 text-xs font-medium text-[#57534E] shadow-xs">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                  </span>
                  Enquiries Open • {contactInfo.responseExpectation}
                </div>
              </motion.div>
            </div>

            {/* Right Floating Animated 3D Hospitality Counter Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="hidden md:flex md:col-span-3 flex-col items-center relative"
            >
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [1, -1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <img
                  src={contactData.rightImage || '/images/about-story.png'}
                  alt="Aajaika Hospitality Team & POS Counter"
                  className="w-36 lg:w-56 xl:w-64 h-auto object-contain drop-shadow-[0_18px_28px_rgba(67,20,7,0.18)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10">
        {/* Unified Two-Tone Concierge + Enquiry Builder Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="w-full overflow-hidden rounded-[24px] border border-[#D6A87C]/60 bg-[#FFFDF9] shadow-[0_28px_70px_-20px_rgba(67,20,7,0.28)] grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Panel: Dark Roast Espresso Concierge Desk */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#2B1911] via-[#3A190C] to-[#231008] p-6 sm:p-8 text-[#FBF7F0] flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                <Bell className="h-5 w-5 text-[#F59E0B]" />
                <h2 className="text-xl font-bold font-display text-white">
                  {contactData.deskTitle || 'Direct Concierge Desk'}
                </h2>
              </div>

              {/* Call Direct Box */}
              <div className="rounded-[16px] border border-[#F59E0B]/20 bg-white/[0.04] p-4 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FCD34D]">
                  <Phone className="h-3 w-3" />
                  Call Direct
                </span>
                <div>
                  <a
                    href={`tel:${(contactInfo.phone || '+918625819177').replace(/\s+/g, '')}`}
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-white hover:text-[#FCD34D] transition-colors font-display"
                  >
                    {contactInfo.phone || '+91 86258 19177'}
                  </a>
                </div>
                <p className="text-xs text-[#D6C7B8]">
                  Speak to a hospitality consultant • {contactInfo.workingHours || 'Mon – Sat, 10:00 AM – 7:00 PM'}
                </p>
              </div>

              {/* Email Channels Box */}
              <div className="rounded-[16px] border border-[#F59E0B]/20 bg-white/[0.04] p-4 space-y-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FCD34D]">
                  <Mail className="h-3 w-3" />
                  Email Channels
                </span>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <p className="text-[#D6C7B8]">
                    Sales &amp; Demos:{' '}
                    <a
                      href={`mailto:${contactInfo.salesEmail}`}
                      className="font-semibold text-[#FCD34D] hover:underline"
                    >
                      {contactInfo.salesEmail}
                    </a>
                  </p>
                  <p className="text-[#D6C7B8]">
                    General Enquiries:{' '}
                    <a
                      href={`mailto:${contactInfo.infoEmail || 'info@aajaika.com'}`}
                      className="font-semibold text-[#FCD34D] hover:underline"
                    >
                      {contactInfo.infoEmail || 'info@aajaika.com'}
                    </a>
                  </p>
                </div>
              </div>

              {/* Real Interactive Company Location Map */}
              <div className="overflow-hidden rounded-[18px] border border-[#F59E0B]/25 bg-[#FFFBF5] shadow-lg">
                <div className="relative h-56 sm:h-64 w-full bg-[#F5EFE6]">
                  <iframe
                    title="Ajalkar Infotech India Private Limited — Karvenagar, Pune"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      contactData.mapQuery ||
                        'Ajalkar Infotech India Private Limited, Hingane Home Colony, Karvenagar, Pune, Maharashtra 411052'
                    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between gap-3 bg-[#F5EFE6] px-4 py-3 text-xs text-[#231710] border-t border-[#E6DDD0]">
                  <span className="flex items-center gap-2 font-medium min-w-0">
                    <MapPin className="h-4 w-4 shrink-0 text-[#9A3412]" />
                    <span className="truncate">
                      {contactInfo.address || 'Karvenagar, Pune, MH 411052 • Near Koliwada Hotel'}
                    </span>
                  </span>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      contactData.mapQuery ||
                        'Ajalkar Infotech India Private Limited, Hingane Home Colony, Karvenagar, Pune, Maharashtra 411052'
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#9A3412]/10 px-2.5 py-1.5 text-[11px] font-bold text-[#9A3412] transition-colors hover:bg-[#9A3412] hover:text-white"
                  >
                    Open Map
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom SLA Pill */}
            <div className="rounded-xl border border-[#F59E0B]/20 bg-white/[0.04] px-4 py-2.5 text-center text-xs text-[#E7C896] flex items-center justify-center gap-2">
              <Zap className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>{contactInfo.responseExpectation}</span>
            </div>
          </div>

          {/* Right Panel: Custom Demo & Enquiry Builder */}
          <div className="lg:col-span-7 p-6 sm:p-9 bg-[#FFFDF9] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFE6DA] pb-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#231710] font-display tracking-tight">
                    {contactData.formTitle || 'Custom Demo & Enquiry Builder'}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E5D50]">
                    {contactData.formSubtitle ||
                      'Share your hotel details below for a guided walkthrough or tailored quote.'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-xs font-bold text-[#9A3412]">
                  <Building2 className="h-3.5 w-3.5 text-[#B45309]" />
                  {contactData.formBadge || 'Hotel Property'}
                </span>
              </div>

            {status.state === 'success' ? (
              <div className="mt-6 rounded-[18px] border border-[#A7F3D0] bg-[#ECFDF5] p-8 text-center space-y-3">
                <CheckCircle2 className="h-11 w-11 text-[#10B981] mx-auto" />
                <h3 className="text-xl font-bold text-[#1C1917] font-display">
                  Enquiry Received
                </h3>
                <p className="text-sm text-[#57534E] max-w-md mx-auto">{status.message}</p>
                {status.refId && (
                  <p className="text-xs font-mono font-semibold text-[#059669]">
                    Reference: {status.refId}
                  </p>
                )}
                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setStatus({ state: 'idle', message: '', refId: '' })}
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={updateField('website')}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {status.state === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#B91C1C]"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 text-[#EF4444]" />
                    <span>{status.message}</span>
                  </div>
                )}

                {/* Purpose Selector */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6E5D50] mb-2">
                    How can we help?
                  </p>
                  <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-2">
                    {purposeOptions.map((opt) => {
                      const Icon = opt.icon;
                      const active = form.enquiryType === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, enquiryType: opt.value }))
                          }
                          className={`inline-flex flex-1 min-w-[130px] items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? 'border-transparent bg-gradient-to-r from-[#7C2D12] to-[#B45309] text-white shadow-sm'
                              : 'border-[#E6DDD0] bg-[#FFFBF5] text-[#5C4D42] hover:border-[#FDBA74] hover:bg-[#FFF7ED] hover:text-[#231710]'
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#FCD34D]' : 'text-[#9A3412]'}`}
                          />
                          <span className="whitespace-nowrap">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Business Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold text-[#231710] mb-1.5"
                    >
                      Full Name <span className="text-[#EF4444]">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A8A29E]" />
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={updateField('name')}
                        placeholder="Your name"
                        className="w-full rounded-[11px] border border-[#E6DDD0] bg-[#FFFBF5] pl-10 pr-4 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:bg-[#FFFFFF] focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none transition-all"
                      />
                    </div>
                    {errors.name && <p className="mt-1 text-xs text-[#EF4444]">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-bold text-[#231710] mb-1.5"
                    >
                      Hotel / Property Name
                    </label>
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A8A29E]" />
                      <input
                        id="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={updateField('businessName')}
                        placeholder="Your hotel name"
                        className="w-full rounded-[11px] border border-[#E6DDD0] bg-[#FFFBF5] pl-10 pr-4 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:bg-[#FFFFFF] focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold text-[#231710] mb-1.5"
                    >
                      Email Address <span className="text-[#EF4444]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A8A29E]" />
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={updateField('email')}
                        placeholder="you@business.com"
                        className="w-full rounded-[11px] border border-[#E6DDD0] bg-[#FFFBF5] pl-10 pr-4 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:bg-[#FFFFFF] focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none transition-all"
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-[#EF4444]">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold text-[#231710] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A8A29E]" />
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={updateField('phone')}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-[11px] border border-[#E6DDD0] bg-[#FFFBF5] pl-10 pr-4 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:bg-[#FFFFFF] focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none transition-all"
                      />
                    </div>
                    {errors.phone && <p className="mt-1 text-xs text-[#EF4444]">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiryType"
                      className="block text-xs font-bold text-[#231710] mb-1.5"
                    >
                      Enquiry Type <span className="text-[#EF4444]">*</span>
                    </label>
                    <select
                      id="enquiryType"
                      value={form.enquiryType}
                      onChange={updateField('enquiryType')}
                      className="w-full rounded-[11px] border border-[#E6DDD0] bg-[#FFFBF5] px-4 py-2.5 text-sm text-[#1C1917] focus:bg-[#FFFFFF] focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none transition-all cursor-pointer"
                    >
                      {enquiryTypeOptions.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Requirements Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold text-[#231710] mb-1.5"
                  >
                    Tell us about your requirements <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    maxLength={2000}
                    required
                    value={form.message}
                    onChange={updateField('message')}
                    placeholder="Tell us about your property, POS counters, thermal printers, or questions..."
                    className="w-full rounded-[11px] border border-[#E6DDD0] bg-[#FFFBF5] px-4 py-3 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:bg-[#FFFFFF] focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none transition-all"
                  />
                  <div className="mt-1 flex items-center justify-between">
                    {errors.message ? (
                      <p className="text-xs text-[#EF4444]">{errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <span className="text-[11px] font-mono text-[#78716C]">
                      {form.message.length} / 2000
                    </span>
                  </div>
                </div>

                {/* Consent & Full-Width Submit CTA */}
                <div className="space-y-4 pt-1">
                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-[#57534E] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={updateField('consent')}
                        className="mt-0.5 h-4 w-4 rounded border-[#E6DDD0] accent-[#9A3412]"
                      />
                      <span>
                        I consent to Aajaika using these details in accordance with the{' '}
                        <Link to="/privacy" className="text-[#9A3412] font-semibold underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-xs text-[#EF4444]">{errors.consent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status.state === 'submitting'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#D97706] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(124,45,18,0.45)] transition-all hover:brightness-105 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {status.state === 'submitting' ? 'Sending...' : submitLabel}
                  </button>
                </div>
              </form>
            )}
            </div>
          </div>
        </motion.div>

        {/* Bottom Trust Caption */}
        <p className="mt-8 text-center text-xs font-medium text-[#6E5D50]">
          Powered by Aajaika • Desktop &amp; Web Hospitality Suite • Priority Support
        </p>
      </div>
    </div>
  );
}
