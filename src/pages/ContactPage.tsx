import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Mail,
  Send,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Building2,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { api } from '../api';
import { useApp } from '../context/AppContext';
import { Button, Breadcrumb, Input, Select, ScrollReveal } from '../components/ui';

type TicketCategory = 'GENERAL' | 'TECHNICAL' | 'ACADEMIC' | 'BILLING' | 'ACCREDITATION';

const CATEGORY_OPTIONS: Array<{ value: TicketCategory; label: string }> = [
  { value: 'GENERAL', label: 'General Inquiries' },
  { value: 'TECHNICAL', label: 'Technical / Live Classroom Support' },
  { value: 'ACADEMIC', label: 'Courses, Exams & Certificates' },
  { value: 'BILLING', label: 'Tuition & Payments' },
  { value: 'ACCREDITATION', label: 'Institution Onboarding & Accreditation' },
];

export const ContactPage: React.FC = () => {
  const { setCurrentPage, currentUser } = useApp();

  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [category, setCategory] = useState<TicketCategory>('GENERAL');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg('Please complete all required fields before submitting your inquiry.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.submitSupportTicket({
        fullName: fullName.trim(),
        email: email.trim(),
        category,
        subject: subject.trim(),
        message: message.trim(),
      });
      const confirmation =
        res.message || 'Your support request has been received. Our operations team will follow up via the email address you provided.';
      setSuccessMsg(confirmation);
      toast.success('Support request submitted', {
        description: 'Our operations team has received your message.',
      });
      setSubject('');
      setMessage('');
    } catch (err: any) {
      const msg = err?.message || 'Unable to submit your request right now. Please try again.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-slate-900 dark:text-slate-100 transition-colors">
      {/* Hero Banner */}
      <section className="relative overflow-hidden hero-navy-animated text-white border-b border-sky-400/20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern-dark opacity-25" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <Breadcrumb
            className="mb-6 [&_button]:text-sky-200/85 [&_button:hover]:text-orange-300 [&_span]:text-white [&_svg]:text-sky-300/60"
            items={[
              { label: 'Home', onClick: () => setCurrentPage('landing') },
              { label: 'Contact & Support' },
            ]}
          />

          <motion.div
            initial={{ opacity: 0.01, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-sky-300/30 text-sky-100 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
              <MessageSquare size={14} className="text-cyan-300" />
              <span>Help Desk &amp; Support</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white mb-4">
              Contact EduSphere
            </h1>
            <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed m-0">
              Submit a question, report a technical issue, or ask about institutional onboarding.
              Messages submitted below are routed directly through the EduSphere support ticket system.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Form & Guidance */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] gap-8 items-start">
          <ScrollReveal direction="left" distance={28} duration={1.0}>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-soft">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white m-0">
                  Submit a Support Request
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                Please include relevant course or account details so our team can respond efficiently.
              </p>

              {successMsg && (
                <div
                  role="status"
                  className="mb-5 flex items-start gap-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 p-4 text-sm text-emerald-800 dark:text-emerald-200 font-medium"
                >
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-400/30 p-4 text-sm text-red-700 dark:text-red-200 font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Select
                    label="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TicketCategory)}
                    options={CATEGORY_OPTIONS}
                  />
                  <Input
                    label="Subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief summary of your inquiry"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1 select-none"
                  >
                    Message Details
                    <span className="text-red-500 font-bold" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your question, technical issue, or institutional request in detail..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-xs outline-none transition-all duration-200 hover:border-orange-400/70 dark:hover:border-orange-400/60 focus:border-orange-500 dark:focus:border-orange-400 focus:ring-4 focus:ring-orange-500/15 resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400 m-0">
                    Responses will be directed to the email address provided above.
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    leftIcon={<Send size={15} />}
                  >
                    {isSubmitting ? 'Submitting…' : 'Send Support Request'}
                  </Button>
                </div>
              </form>
            </div>
          </ScrollReveal>

          {/* Right Support Info Column (no invented contact details) */}
          <ScrollReveal direction="right" distance={28} duration={1.0} className="space-y-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-3">
                <HelpCircle size={18} className="text-blue-700 dark:text-sky-300" />
                <h3 className="text-base font-bold text-slate-950 dark:text-white m-0">
                  How Support Works
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 list-none p-0 m-0">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck size={16} className="text-orange-500 dark:text-orange-400 shrink-0 mt-0.5" />
                  <span>Every inquiry is logged as a tracked support ticket in the EduSphere operations queue.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>For course-specific academic questions or certificate issuance, please mention the course title and your institution.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-2.5">
                <Building2 size={18} className="text-teal-700 dark:text-teal-300" />
                <h3 className="text-base font-bold text-slate-950 dark:text-white m-0">
                  Institution Onboarding
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Representing a school, college, TVET institute, or university? You can submit your
                accreditation dossier directly through the Institutions onboarding portal.
              </p>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setCurrentPage('institution-register')}
                rightIcon={<ArrowRight size={14} />}
                className="w-full"
              >
                Register an Institution
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
