import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { api } from '../api';
import { ITenant } from '../types';
import {
  Search,
  School,
  GraduationCap,
  Briefcase,
  UserCheck,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Video,
  Building2,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Layers,
  Award,
  Sparkles,
  Globe2,
  BookOpen,
  ClipboardCheck,
  Lock,
  LayoutDashboard,
  Users,
  BarChart3,
  HelpCircle,
} from 'lucide-react';
import {
  Button,
  ScrollReveal,
  TextReveal,
  FadeUpText,
  StaggerRevealGroup,
  StaggerRevealItem,
  alternatingDirection,
  floatingClass,
} from '../components/ui';
import { CourseCatalog } from '../components/catalog/CourseCatalog';
import { cn } from '../lib/utils';

export const LandingPage: React.FC = () => {
  const { openCourse, setCurrentPage, openVerification, t, activeTenant, refreshTenantPortal, currentUser } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const [tenants, setTenants] = useState<ITenant[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [activeAudience, setActiveAudience] = useState<string>('All');
  const [activeArchIndex, setActiveArchIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const calmEase = [0.22, 1, 0.36, 1] as const;

  useEffect(() => {
    api.getTenants()
      .then((res) => setTenants(res.tenants || []))
      .catch(() => setTenants([]));
  }, []);

  const scrollToCatalog = () => {
    document.getElementById('course-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGetStarted = () => {
    if (!currentUser) {
      setCurrentPage('register');
      return;
    }
    switch (currentUser.activeRole) {
      case 'PLATFORM_ADMIN':
        setCurrentPage('admin-dashboard');
        break;
      case 'INSTITUTION_ADMIN':
        setCurrentPage('institution-admin');
        break;
      case 'INSTRUCTOR':
        setCurrentPage('teacher-studio');
        break;
      default:
        setCurrentPage('learner-dashboard');
        break;
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSearch(searchTerm);
    scrollToCatalog();
  };

  const handleQuickTopic = (topic: string) => {
    setSearchTerm(topic);
    setAppliedSearch(topic);
    scrollToCatalog();
  };

  const audienceCategories = [
    {
      id: 'schools',
      label: 'High Schools & Secondary',
      subtext: 'Grades 9–12 standardized curriculum, live virtual classrooms, and accredited assessments',
      iconBg: 'bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-500/15 dark:text-sky-300 dark:border-blue-400/30',
      icon: <School size={20} />,
    },
    {
      id: 'universities',
      label: 'Universities & Colleges',
      subtext: 'Accredited undergraduate and graduate degree coursework with strict multi-tenant isolation',
      iconBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30',
      icon: <GraduationCap size={20} />,
    },
    {
      id: 'training',
      label: 'TVET & Technical Institutes',
      subtext: 'Vocational certifications, hands-on lab modules, and industry career pathways',
      iconBg: 'bg-teal-50 text-teal-700 border-teal-200/70 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/30',
      icon: <Briefcase size={20} />,
    },
    {
      id: 'independent',
      label: 'Independent Scholars',
      subtext: 'Self-paced professional courses, open syllabus access, and verified credentials',
      iconBg: 'bg-cyan-50 text-cyan-800 border-cyan-200/70 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30',
      icon: <UserCheck size={20} />,
    },
  ];

  const architectureSteps = [
    {
      step: '01',
      title: 'Accreditation & Isolation',
      description:
        'Schools and universities upload official licenses for Platform Admin verification. Once approved, dedicated tenant barriers guarantee autonomous record management.',
      highlights: ['Document Dossier Review', 'Custom Branded Portals', 'Role & Tenant Scoping'],
      ctaLabel: 'Onboard Your Institution',
      onAction: () => setCurrentPage('institution-register'),
      icon: <Building2 size={20} />,
      color: 'text-blue-700 bg-blue-50 border-blue-200/80 dark:text-sky-300 dark:bg-blue-500/15 dark:border-blue-400/30',
    },
    {
      step: '02',
      title: 'Curriculum Authoring',
      description:
        'Instructors publish modular syllabi with video lectures, reading materials, SCORM documents, and graded anti-cheating assessments with custom pass benchmarks.',
      highlights: ['HLS Adaptive Streaming', 'Chapter Mandatory Quizzes', 'Excel / CSV Exam Import'],
      ctaLabel: 'Explore Curricula',
      onAction: scrollToCatalog,
      icon: <Layers size={20} />,
      color: 'text-indigo-700 bg-indigo-50 border-indigo-200/80 dark:text-indigo-300 dark:bg-indigo-500/15 dark:border-indigo-400/30',
    },
    {
      step: '03',
      title: 'Live Interactive Lectures',
      description:
        'Integrated low-latency virtual stages enable synchronized lectures, live screen sharing, chat discourse, and automatic participant attendance logs.',
      highlights: ['Real-Time Q&A & Discourse', 'Host Moderation Controls', 'Attendance Recording'],
      ctaLabel: 'Browse Live-Ready Courses',
      onAction: scrollToCatalog,
      icon: <Video size={20} />,
      color: 'text-teal-700 bg-teal-50 border-teal-200/80 dark:text-teal-300 dark:bg-teal-500/15 dark:border-teal-400/30',
    },
    {
      step: '04',
      title: 'Cryptographic Certificates',
      description:
        'Upon syllabus completion, scholars receive verifiable certificates stamped with SHA-256 hashes, instantly verifiable by employers without login requirements.',
      highlights: ['Instant PDF Diploma Export', 'Embedded Verification QR', 'Public Audit Ledger'],
      ctaLabel: 'Verify a Certificate',
      onAction: () => openVerification(''),
      icon: <Award size={20} />,
      color: 'text-cyan-800 bg-cyan-50 border-cyan-200/80 dark:text-cyan-300 dark:bg-cyan-500/15 dark:border-cyan-400/30',
    },
  ];

  const workspacePreviews = [
    {
      role: 'For Students & Scholars',
      title: 'Focused Learning Workspace',
      description: 'Track enrolled courses, resume the next chapter seamlessly, attend live classes, and export verified credentials.',
      features: ['Personalized progress meters', 'Chapter quizzes & proctored exams', 'Instant QR-verified certificates'],
      icon: <BookOpen size={20} />,
      accent: 'text-blue-700 bg-blue-50 border-blue-200/80 dark:text-sky-300 dark:bg-blue-500/15 dark:border-blue-400/30',
      actionLabel: 'Start Learning',
      onAction: () => setCurrentPage(currentUser ? 'learner-dashboard' : 'register'),
    },
    {
      role: 'For Faculty & Instructors',
      title: 'Course & Exam Authoring Studio',
      description: 'Build multi-module curricula, upload HLS video lectures, import Excel/CSV question banks, and monitor student mastery.',
      features: ['4-step course builder studio', 'Excel / CSV & paste-text exam import', 'Custom certificate branding'],
      icon: <Layers size={20} />,
      accent: 'text-indigo-700 bg-indigo-50 border-indigo-200/80 dark:text-indigo-300 dark:bg-indigo-500/15 dark:border-indigo-400/30',
      actionLabel: 'Explore Studio',
      onAction: () => setCurrentPage(currentUser?.activeRole === 'INSTRUCTOR' ? 'teacher-studio' : 'login'),
    },
    {
      role: 'For Institutions & Deans',
      title: 'Branded Campus Administration',
      description: 'Manage instructors, students, admissions, course approval queues, and official institutional seals under strict isolation.',
      features: ['Custom logo, stamp & color theme', 'Course & assessment review queue', 'Academic governance & bulletins'],
      icon: <Building2 size={20} />,
      accent: 'text-teal-700 bg-teal-50 border-teal-200/80 dark:text-teal-300 dark:bg-teal-500/15 dark:border-teal-400/30',
      actionLabel: 'Register Institution',
      onAction: () => setCurrentPage('institution-register'),
    },
    {
      role: 'For Platform Governance',
      title: 'Multi-Tenant Oversight Console',
      description: 'Approve accreditation dossiers, supervise institutional status, and maintain platform-wide compliance audit telemetry.',
      features: ['Tenant onboarding & approval flow', 'Role-based access separation', 'Immutable activity audit trails'],
      icon: <BarChart3 size={20} />,
      accent: 'text-cyan-800 bg-cyan-50 border-cyan-200/80 dark:text-cyan-300 dark:bg-cyan-500/15 dark:border-cyan-400/30',
      actionLabel: 'Verify Credentials',
      onAction: () => openVerification(''),
    },
  ];

  const faqs = [
    {
      question: 'How do institutions maintain independent branding and isolated records?',
      answer:
        'Each verified institution receives a dedicated tenant boundary with scoped database isolation, custom logo and primary color theming, and autonomous management of its instructors, learners, courses, and official credentials.',
    },
    {
      question: 'How can employers or registrars verify an EduSphere certificate?',
      answer:
        'Every earned certificate carries a unique verification code (e.g., EDU-XXXX-XXXX-XXXX), an embedded QR code, and a SHA-256 verification hash. Anyone can confirm authenticity on the public Verify Certificate page without creating an account.',
    },
    {
      question: 'Does EduSphere support importing existing exams and question banks?',
      answer:
        'Yes. Instructors can build questions manually, paste formatted text directly into the exam builder, or import structured .xlsx and .csv templates with validation, preview editing, and draft saving.',
    },
    {
      question: 'Which educational sectors are supported on the platform?',
      answer:
        'EduSphere is designed for secondary & high schools, universities & colleges, TVET & technical vocational institutes, and independent self-paced learners.',
    },
  ];

  const heroPillars = [
    {
      icon: <BookOpen size={17} className="text-sky-300" />,
      title: 'Structured Course Studio',
      detail: 'Modular chapters, HLS video & quizzes',
      action: scrollToCatalog,
    },
    {
      icon: <Video size={17} className="text-cyan-300" />,
      title: 'Live Virtual Classrooms',
      detail: 'Real-time Q&A, stage & attendance',
      action: () => setCurrentPage(currentUser ? 'live-classroom' : 'login'),
    },
    {
      icon: <ClipboardCheck size={17} className="text-blue-200" />,
      title: 'Proctored Assessments',
      detail: 'Excel/CSV import & integrity telemetry',
      action: scrollToCatalog,
    },
    {
      icon: <Award size={17} className="text-emerald-300" />,
      title: 'SHA-256 Certificates',
      detail: 'QR-verified institutional credentials',
      action: () => openVerification(''),
    },
  ];

  const platformTrustHighlights = [
    {
      icon: <Building2 size={18} className="text-[#174A75] dark:text-sky-300" />,
      value: tenants.length > 0 ? String(tenants.filter((item) => item.status === 'VERIFIED').length || tenants.length) : 'Multi-Tenant',
      label: tenants.length > 0 ? 'Active Institutional Portals' : 'Isolated Campus Portals',
    },
    {
      icon: <Users size={18} className="text-[#167D9A] dark:text-cyan-300" />,
      value: '4 Roles',
      label: 'Student, Instructor, Institution & Admin',
    },
    {
      icon: <LayoutDashboard size={18} className="text-blue-700 dark:text-sky-300" />,
      value: '5 Languages',
      label: 'English, አማርኛ, Afaan Oromoo, العربية, Français',
    },
    {
      icon: <ShieldCheck size={18} className="text-emerald-700 dark:text-emerald-300" />,
      value: 'SHA-256',
      label: 'Tamper-Evident Public Credential Ledger',
    },
  ];

  const quickTopics = ['Computer Science', 'Physics', 'Engineering', 'Leadership'];

  return (
    <div className="bg-white dark:bg-canvas min-h-screen flex flex-col text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* ─── Dark Animated Navy-Cyan Aurora Hero Section ─────────────────────── */}
      <section
        aria-label="Unified Learning Infrastructure Hero Banner"
        className="relative w-full overflow-hidden hero-navy-animated border-b border-sky-400/20 text-white"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-[30%] -left-[8%] h-[75%] w-[52%] rounded-full bg-blue-500/25 blur-[100px] animate-aurora-1 motion-reduce:animate-none" />
          <div className="absolute -bottom-[28%] right-[2%] h-[72%] w-[50%] rounded-full bg-cyan-400/25 blur-[104px] animate-aurora-2 motion-reduce:animate-none" />
          <div className="absolute top-[18%] left-[44%] h-[46%] w-[38%] rounded-full bg-sky-300/12 blur-[96px] animate-aurora-3 motion-reduce:animate-none" />
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-30" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07152E]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Gradual Editorial Copy & Actions */}
            <div className="lg:col-span-7">
              {activeTenant && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0.01, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: calmEase }}
                  className="mb-4 inline-flex items-center gap-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 shadow-sm"
                  style={{ borderLeftWidth: 3, borderLeftColor: activeTenant.branding?.primaryColor || '#38BDF8' }}
                >
                  <Building2 size={14} className="text-sky-300 shrink-0" />
                  <span className="text-xs font-extrabold text-white">{activeTenant.name}</span>
                  {(activeTenant.branding?.welcomeMessage || activeTenant.branding?.portalTagline) && (
                    <span className="text-xs text-sky-100/85 border-l border-white/20 pl-2.5 truncate max-w-[260px]">
                      {activeTenant.branding?.welcomeMessage || activeTenant.branding?.portalTagline}
                    </span>
                  )}
                </motion.div>
              )}

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0.01, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.0, ease: calmEase }}
                className="mb-5"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/35 text-sky-100 text-[11px] font-bold uppercase tracking-[0.12em]">
                  <ShieldCheck size={14} className="text-cyan-300 shrink-0" />
                  <span>Accredited Multi-Tenant Academic Platform</span>
                </span>
              </motion.div>

              <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.09] tracking-[-0.03em] drop-shadow-sm">
                <motion.span
                  initial={shouldReduceMotion ? false : { opacity: 0.01, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 1.25, delay: shouldReduceMotion ? 0 : 0.1, ease: calmEase }}
                  className="inline-block will-change-transform"
                >
                  Unified Learning Infrastructure for{' '}
                </motion.span>{' '}
                <motion.span
                  initial={shouldReduceMotion ? false : { opacity: 0.01, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 1.35, delay: shouldReduceMotion ? 0 : 0.42, ease: calmEase }}
                  className="relative inline-block will-change-transform"
                >
                  <span className="font-serif italic font-bold bg-gradient-to-r from-sky-200 via-cyan-200 to-white bg-clip-text text-transparent pr-1">
                    National Scale
                  </span>
                  <motion.span
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 1.0, delay: shouldReduceMotion ? 0 : 0.95, ease: calmEase }}
                    className="block h-[2.5px] w-full origin-left rounded-full bg-gradient-to-r from-sky-300 via-cyan-200 to-white/70 mt-1"
                  />
                </motion.span>
              </h1>

              <FadeUpText immediate delay={0.6} duration={1.2}>
                <p className="mt-5 mb-8 text-sm sm:text-base lg:text-lg text-sky-100/90 max-w-xl leading-relaxed">
                  EduSphere connects high schools, TVET institutes, colleges, and universities in one refined academic workspace—complete with live classrooms, proctored assessments, and tamper-evident credentials.
                </p>
              </FadeUpText>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0.01, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.15, delay: shouldReduceMotion ? 0 : 0.85, ease: calmEase }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#07152E] dark:text-white hover:bg-orange-600 hover:text-white dark:hover:bg-orange-500 border border-white/80 dark:border-slate-500/70 hover:border-orange-500 font-bold text-sm sm:text-base px-7 py-3.5 shadow-[0_12px_32px_-8px_rgba(7,21,46,0.55)] hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={17} />
                </button>

                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-sm sm:text-base px-7 py-3.5 border border-white/30 hover:border-sky-200/60 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Get Started</span>
                </button>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0.01 }}
                animate={{ opacity: 1 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.2, delay: shouldReduceMotion ? 0 : 1.1, ease: calmEase }}
                className="mt-8 pt-6 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2.5 text-xs sm:text-sm text-sky-100/90 font-medium"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-cyan-300 shrink-0" />
                  Strict Tenant Isolation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-cyan-300 shrink-0" />
                  Live WebRTC Classrooms
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-300 shrink-0" />
                  SHA-256 Verified Credentials
                </span>
              </motion.div>
            </div>

            {/* Right Column: Floating Glassmorphic Workspace Showcase */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.01, x: 42, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.4, delay: shouldReduceMotion ? 0 : 0.45, ease: calmEase }}
              className="lg:col-span-5"
            >
              <div className="animate-float-slow motion-reduce:animate-none rounded-3xl bg-[#07152E]/55 backdrop-blur-xl border border-white/20 p-5 sm:p-6 shadow-[0_28px_72px_-16px_rgba(3,10,24,0.65)] overflow-hidden">
                <div className="relative h-28 sm:h-32 -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 mb-5 overflow-hidden border-b border-white/15">
                  <img
                    src="/assets/hero-banner.jpg"
                    alt="Educator holding illuminated graduation cap over digital learning workspace"
                    className="w-full h-full object-cover object-center opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07152E] via-[#07152E]/45 to-[#167D9A]/25"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07152E]/70 backdrop-blur-md border border-emerald-300/35 text-emerald-200 text-[10px] font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                    Active
                  </span>
                </div>

                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/12">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400/30 to-cyan-500/20 border border-sky-300/30 flex items-center justify-center">
                      <GraduationCap size={18} className="text-sky-200" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white leading-tight">Academic Ecosystem</div>
                      <div className="text-[11px] text-sky-200/80">Integrated Institution Workspace</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {heroPillars.map((pillar) => (
                    <button
                      key={pillar.title}
                      type="button"
                      onClick={pillar.action}
                      className="w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-sky-300/35 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                          {pillar.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate">{pillar.title}</div>
                          <div className="text-xs text-sky-100/75 truncate">{pillar.detail}</div>
                        </div>
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-sky-200/60 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0"
                      />
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/12 flex items-center justify-between text-[11px] text-sky-100/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock size={12} className="text-cyan-300" />
                    Role-Based Multi-Tenant Security
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage('institution-register')}
                    className="text-sky-200 hover:text-white font-semibold underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Register Campus
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Bright Search & Live Platform Overview Strip (#FFFFFF) ─────────── */}
      <section className="bg-white dark:bg-[#0B1629] border-b border-slate-200/80 dark:border-slate-800 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
        <ScrollReveal direction="up" distance={20} duration={1.2} className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex-1 max-w-2xl">
              <form
                onSubmit={handleSearch}
                className="flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-2xl bg-[#F5F9FF] dark:bg-slate-900 border border-blue-100 dark:border-slate-700 shadow-soft focus-within:border-blue-600 dark:focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-blue-600/10 transition-all"
              >
                <div className="relative flex-1 flex items-center">
                  <Search size={18} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search by topic, faculty, course code, or syllabus..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setAppliedSearch(e.target.value);
                    }}
                    className="w-full h-11 pl-11 pr-3 bg-transparent text-slate-950 dark:text-white rounded-xl text-sm sm:text-base outline-none placeholder:text-slate-400"
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="h-11 px-6 rounded-xl shrink-0">
                  {t.searchBtn}
                </Button>
              </form>

              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                  Popular:
                </span>
                {quickTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleQuickTopic(topic)}
                    className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 hover:bg-[#102B50] hover:text-white dark:hover:bg-sky-600 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold transition-all cursor-pointer shadow-xs"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-end xl:items-center gap-4 shrink-0">
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                Need an isolated campus portal?
              </div>
              <Button
                onClick={() => setCurrentPage('institution-register')}
                variant="secondary"
                size="md"
                leftIcon={<Building2 size={15} />}
                className="shrink-0"
              >
                Register Institution
              </Button>
            </div>
          </div>

          {/* Real Platform Capabilities Strip */}
          <StaggerRevealGroup className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerDelay={0.14}>
            {platformTrustHighlights.map((item, idx) => (
              <StaggerRevealItem key={item.label} direction={alternatingDirection(idx)} distance={34} duration={1.25}>
                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F5F9FF] dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 card-hover-lift">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-xs">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-base font-extrabold text-[#07152E] dark:text-white leading-tight tabular-nums">
                      {item.value}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate mt-0.5">
                      {item.label}
                    </div>
                  </div>
                </div>
              </StaggerRevealItem>
            ))}
          </StaggerRevealGroup>
        </ScrollReveal>
      </section>

      {/* ─── Multi-Tier Learning Sectors (#F0F7FF) ──────────────────────────── */}
      <section className="bg-[#F0F7FF] dark:bg-canvas py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-blue-100/90 dark:border-slate-800 transition-colors overflow-x-clip">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <ScrollReveal yOffset={14} duration={1.0}>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#174A75] dark:text-sky-300 uppercase tracking-[0.12em] mb-2.5">
                  <Globe2 size={14} />
                  <span>Multi-Tier Learning Sectors</span>
                </div>
              </ScrollReveal>
              <TextReveal
                as="h2"
                text="Tailored Environments for Every Educational Tier"
                duration={1.3}
                className="text-2xl sm:text-4xl font-extrabold text-[#07152E] dark:text-white tracking-[-0.025em]"
              />
              <FadeUpText delay={0.25} duration={1.25}>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
                  Select an academic sector to filter accredited programs, curricula, and institutional portals.
                </p>
              </FadeUpText>
            </div>
            {activeAudience !== 'All' && (
              <div className="self-start sm:self-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-blue-500/15 hover:bg-blue-50 border border-blue-200 dark:border-blue-400/30 text-xs font-bold text-blue-700 dark:text-sky-300 cursor-pointer transition-colors shadow-xs"
                >
                  <span>Jump to filtered courses</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAudience('All')}
                  className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Show all sectors
                </button>
              </div>
            )}
          </div>

          <StaggerRevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.16}>
            {audienceCategories.map((cat, idx) => {
              const isActive = activeAudience === cat.id;
              return (
                <StaggerRevealItem key={cat.id} direction={alternatingDirection(idx)} distance={40} duration={1.35} className="h-full">
                  <div
                    onClick={() => setActiveAudience(isActive ? 'All' : cat.id)}
                    tabIndex={0}
                    role="button"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveAudience(isActive ? 'All' : cat.id);
                      }
                    }}
                    className={cn(
                      'h-full relative overflow-hidden bg-white dark:bg-slate-900 rounded-2xl p-6 border flex flex-col justify-between cursor-pointer card-hover-lift outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      floatingClass(idx),
                      isActive
                        ? 'border-[#167D9A] dark:border-cyan-400 ring-2 ring-[#167D9A]/20 shadow-elevated bg-cyan-50/25 dark:bg-cyan-950/25'
                        : 'border-blue-100/90 dark:border-slate-800 shadow-soft'
                    )}
                  >
                    <div>
                      <div
                        className={cn(
                          'w-11 h-11 rounded-xl border flex items-center justify-center mb-5 transition-colors',
                          isActive
                            ? 'bg-[#174A75] text-white border-[#174A75] shadow-xs'
                            : cat.iconBg
                        )}
                      >
                        {cat.icon}
                      </div>
                      <div className="font-semibold text-base text-[#07152E] dark:text-white tracking-tight mb-2">
                        {cat.label}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {cat.subtext}
                      </div>
                    </div>

                    <div
                      className={cn(
                        'mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold',
                        isActive ? 'text-[#167D9A] dark:text-cyan-300 font-bold' : 'text-slate-500 dark:text-slate-400'
                      )}
                    >
                      <span>{isActive ? 'Filtered View Active' : 'Filter by this tier'}</span>
                      <ChevronRight size={15} className={cn('transition-transform', isActive && 'translate-x-0.5')} />
                    </div>
                  </div>
                </StaggerRevealItem>
              );
            })}
          </StaggerRevealGroup>
        </div>
      </section>

      {/* ─── Featured Courses Catalog (#FFFFFF) ──────────────────────────────── */}
      <div className="bg-white dark:bg-[#091224] transition-colors overflow-x-clip">
        <CourseCatalog
          externalSearch={appliedSearch}
          audienceFilter={activeAudience}
          onClearAudienceFilter={() => {
            setActiveAudience('All');
            setSearchTerm('');
            setAppliedSearch('');
          }}
          onSelectCourse={openCourse}
        />
      </div>

      {/* ─── How EduSphere Works: 4-Step Pipeline (#F5F9FF) ─────────────────── */}
      <section className="relative bg-[#F5F9FF] dark:bg-canvas border-y border-blue-100/90 dark:border-slate-800 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip transition-colors">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <ScrollReveal yOffset={14} duration={1.0}>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-700 text-[#174A75] dark:text-sky-300 text-xs font-bold uppercase tracking-[0.12em] mb-4 shadow-xs">
                <Sparkles size={13} className="text-[#167D9A] dark:text-cyan-300" />
                Platform Architecture
              </div>
            </ScrollReveal>
            <TextReveal
              as="h2"
              text="From Campus Onboarding to Verified Graduation"
              duration={1.3}
              className="text-2xl sm:text-4xl font-extrabold text-[#07152E] dark:text-white tracking-[-0.025em]"
            />
            <FadeUpText delay={0.28} duration={1.25}>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                Every institution maintains autonomous admissions, faculty review queues, live classrooms, and tamper-evident academic credentials.
              </p>
            </FadeUpText>
          </div>

          <StaggerRevealGroup className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6" staggerDelay={0.16}>
            <div aria-hidden="true" className="hidden lg:block absolute top-11 left-16 right-16 h-px bg-blue-200/80 dark:bg-slate-800 pointer-events-none" />
            {architectureSteps.map((item, idx) => {
              const isSelected = activeArchIndex === idx;
              return (
                <StaggerRevealItem key={item.step} direction={alternatingDirection(idx)} distance={40} duration={1.35} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveArchIndex(idx)}
                    onMouseEnter={() => setActiveArchIndex(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      'w-full h-full relative text-left bg-white dark:bg-slate-900 rounded-2xl border p-6 card-hover-lift group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      isSelected
                        ? 'border-[#167D9A] dark:border-cyan-400 ring-2 ring-[#167D9A]/15 shadow-elevated'
                        : 'border-blue-100/90 dark:border-slate-800 shadow-soft'
                    )}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className={cn('w-10 h-10 rounded-xl border flex items-center justify-center', item.color)}>
                        {item.icon}
                      </div>
                      <span
                        className={cn(
                          'font-serif italic text-2xl font-bold transition-colors select-none tabular-nums',
                          isSelected
                            ? 'text-[#167D9A] dark:text-cyan-300'
                            : 'text-slate-300 dark:text-slate-700 group-hover:text-[#167D9A]/70'
                        )}
                      >
                        {item.step}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-[#174A75] dark:text-sky-300 uppercase tracking-[0.08em] mb-1.5">
                      Step {item.step}
                    </div>
                    <h3 className="text-base font-semibold text-[#07152E] dark:text-white tracking-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </button>
                </StaggerRevealItem>
              );
            })}
          </StaggerRevealGroup>

          {architectureSteps[activeArchIndex] && (
            <ScrollReveal direction="up" distance={20} delay={0.12} duration={1.15}>
              <div className="mt-7 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 p-5 sm:p-6 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#174A75] dark:text-sky-300">
                    Stage {architectureSteps[activeArchIndex].step} • {architectureSteps[activeArchIndex].title}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {architectureSteps[activeArchIndex].highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F9FF] dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{highlight}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={architectureSteps[activeArchIndex].onAction}
                  rightIcon={<ArrowRight size={14} />}
                  className="shrink-0 self-start md:self-auto"
                >
                  {architectureSteps[activeArchIndex].ctaLabel}
                </Button>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ─── Role-Based Platform Workspace Previews (#FFFFFF) ──────────────── */}
      <section className="bg-white dark:bg-[#091224] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-blue-100/80 dark:border-slate-800 transition-colors overflow-x-clip">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <ScrollReveal yOffset={14} duration={1.0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F0F7FF] dark:bg-blue-500/15 border border-blue-200/80 dark:border-blue-400/30 text-[#174A75] dark:text-sky-300 text-xs font-bold uppercase tracking-[0.12em] mb-3">
                <LayoutDashboard size={13} />
                <span>Unified Workspaces</span>
              </div>
            </ScrollReveal>
            <TextReveal
              as="h2"
              text="Dedicated Tools for Every Role in Education"
              duration={1.3}
              className="text-2xl sm:text-4xl font-extrabold text-[#07152E] dark:text-white tracking-[-0.025em]"
            />
            <FadeUpText delay={0.25} duration={1.25}>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                From independent scholars to university deans, every user works in a purpose-built dashboard backed by one cohesive design system.
              </p>
            </FadeUpText>
          </div>

          <StaggerRevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.16}>
            {workspacePreviews.map((ws, idx) => (
              <StaggerRevealItem key={ws.title} direction={alternatingDirection(idx)} distance={44} duration={1.4} className="h-full">
                <div className="h-full rounded-2xl bg-[#F5F9FF]/70 dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between shadow-soft card-hover-lift">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className={cn('w-11 h-11 rounded-xl border flex items-center justify-center', ws.accent)}>
                        {ws.icon}
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#174A75] dark:text-sky-300 bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 px-3 py-1 rounded-full">
                        {ws.role}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#07152E] dark:text-white tracking-tight mb-2">
                      {ws.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                      {ws.description}
                    </p>
                    <ul className="space-y-2 list-none p-0 m-0 text-xs sm:text-sm text-slate-700 dark:text-slate-200 mb-6">
                      {ws.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle2 size={15} className="text-[#167D9A] dark:text-cyan-300 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-blue-100/80 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={ws.onAction}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174A75] dark:text-sky-300 hover:text-[#167D9A] dark:hover:text-white bg-transparent border-0 p-0 cursor-pointer transition-colors"
                    >
                      <span>{ws.actionLabel}</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </StaggerRevealItem>
            ))}
          </StaggerRevealGroup>
        </div>
      </section>

      {/* ─── Partner Institutions Showcase (#F0F7FF) ────────────────────────── */}
      <section className="bg-[#F0F7FF] dark:bg-canvas py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-blue-100/90 dark:border-slate-800 transition-colors overflow-x-clip">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex justify-between items-end mb-10 flex-wrap gap-4">
            <div>
              <ScrollReveal yOffset={12} duration={1.0}>
                <div className="text-xs font-bold text-[#174A75] dark:text-sky-300 uppercase tracking-wider mb-2 flex items-center gap-2 flex-wrap">
                  <span>Accredited Institutional Partners</span>
                  {tenants.length > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold normal-case tracking-normal">
                      {tenants.filter((item) => item.status === 'VERIFIED').length || tenants.length} Active Portals
                    </span>
                  )}
                </div>
              </ScrollReveal>
              <TextReveal
                as="h2"
                text="Higher Education & Certified Academies"
                duration={1.3}
                className="text-2xl sm:text-4xl font-extrabold text-[#07152E] dark:text-white tracking-tight"
              />
            </div>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setCurrentPage('institution-register')}
              rightIcon={<ExternalLink size={14} />}
            >
              Onboard Your Institution
            </Button>
          </div>

          {tenants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tenants.slice(0, 4).map((tenant, idx) => (
                <ScrollReveal
                  key={tenant.id}
                  direction={alternatingDirection(idx)}
                  distance={42}
                  duration={1.35}
                  delay={(idx % 4) * 0.14}
                  className="h-full"
                >
                  <div className={cn('h-full bg-white dark:bg-slate-900 rounded-2xl border border-blue-100/90 dark:border-slate-800 p-5 flex flex-col justify-between shadow-soft card-hover-lift', floatingClass(idx))}>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        {tenant.branding?.logoUrl ? (
                          <img
                            src={tenant.branding.logoUrl}
                            alt={`${tenant.name} logo`}
                            className="w-11 h-11 rounded-xl object-contain bg-white border border-slate-200 p-0.5 shadow-xs"
                          />
                        ) : (
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-xs"
                            style={{
                              background: tenant.branding?.primaryColor
                                ? `linear-gradient(135deg, ${tenant.branding.primaryColor}, ${tenant.branding.secondaryColor || '#07152E'})`
                                : 'linear-gradient(135deg, #07152E, #167D9A)',
                            }}
                          >
                            {tenant.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <span
                          className={cn(
                            'px-2.5 py-0.5 rounded-full text-[11px] font-bold border',
                            tenant.status === 'VERIFIED'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30'
                              : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                          )}
                        >
                          {tenant.status === 'VERIFIED' ? 'Ministry Accredited' : tenant.status}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-[#07152E] dark:text-white mb-1 line-clamp-1">
                        {tenant.name}
                      </h3>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-4">
                        {tenant.type || 'Higher Education Institution'}
                      </div>

                      <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-1.5 bg-[#F5F9FF] dark:bg-slate-800/70 rounded-xl p-3 border border-blue-100/80 dark:border-slate-700/80">
                        <div className="truncate">
                          <strong className="text-slate-800 dark:text-white">Domain:</strong>{' '}
                          {tenant.domains?.[0] || `${tenant.slug}.edusphere.io`}
                        </div>
                        <div className="truncate">
                          <strong className="text-slate-800 dark:text-white">Contact:</strong> {tenant.contactEmail}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium">Dedicated Tenant</span>
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof refreshTenantPortal === 'function') {
                            void refreshTenantPortal(tenant.slug || tenant.id);
                          }
                          scrollToCatalog();
                        }}
                        className="text-[#174A75] dark:text-sky-300 hover:text-[#167D9A] dark:hover:text-white font-bold bg-transparent border-0 p-0 cursor-pointer"
                      >
                        Open Portal →
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal direction="up" distance={24} duration={1.2}>
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-soft">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/15 text-[#174A75] dark:text-sky-300 border border-blue-200/70 dark:border-blue-400/30 flex items-center justify-center shrink-0">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#07152E] dark:text-white">
                      Institutional Onboarding Open for Accredited Campuses
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      Universities, polytechnics, and secondary schools can submit accreditation dossiers for isolated tenant provisioning.
                    </p>
                  </div>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setCurrentPage('institution-register')}
                  rightIcon={<ArrowRight size={15} />}
                  className="shrink-0"
                >
                  Submit Institution Dossier
                </Button>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ─── Frequently Asked Questions (#FFFFFF) ───────────────────────────── */}
      <section className="bg-white dark:bg-[#091224] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-blue-100/80 dark:border-slate-800 transition-colors">
        <div className="max-w-[880px] mx-auto">
          <div className="text-center mb-10">
            <ScrollReveal yOffset={12} duration={1.0}>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0F7FF] dark:bg-blue-500/15 border border-blue-200/80 dark:border-blue-400/30 text-[#174A75] dark:text-sky-300 text-xs font-bold uppercase tracking-[0.12em] mb-3">
                <HelpCircle size={13} />
                <span>Support & Answers</span>
              </div>
            </ScrollReveal>
            <TextReveal
              as="h2"
              text="Frequently Asked Questions"
              duration={1.3}
              className="text-2xl sm:text-4xl font-extrabold text-[#07152E] dark:text-white tracking-tight"
            />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <ScrollReveal key={faq.question} direction={alternatingDirection(idx)} distance={32} duration={1.2} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-[#F5F9FF]/60 dark:bg-slate-900 overflow-hidden transition-colors">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 bg-transparent border-0 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#07152E] dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={cn(
                          'text-[#174A75] dark:text-sky-300 shrink-0 transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: calmEase }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Bright Final Call-to-Action (#F0F7FF → #F5F9FF) ────────────────── */}
      <section className="bg-gradient-to-b from-[#F0F7FF] to-[#F5F9FF] dark:bg-canvas py-16 sm:py-20 px-4 sm:px-6 lg:px-8 transition-colors">
        <ScrollReveal direction="up" distance={26} duration={1.3} className="max-w-[1280px] mx-auto">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 shadow-elevated p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F7FF] dark:bg-blue-500/15 border border-blue-200 dark:border-blue-400/30 text-[#174A75] dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-3.5">
                <Award size={14} />
                <span>Verifiable Academic Credentials</span>
              </div>
              <TextReveal
                as="h2"
                text="Launch Accredited Learning or Verify Earned Credentials Instantly"
                duration={1.3}
                className="text-2xl sm:text-4xl font-extrabold text-[#07152E] dark:text-white tracking-tight"
              />
              <FadeUpText delay={0.25} duration={1.25}>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                  Employers, registrars, and admissions boards can authenticate SHA-256 certificates publicly without requiring an account.
                </p>
              </FadeUpText>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                variant="primary"
                size="lg"
                onClick={() => openVerification('')}
                leftIcon={<ShieldCheck size={16} />}
              >
                Verify a Certificate
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setCurrentPage('register')}
                rightIcon={<ArrowRight size={16} />}
              >
                Create Free Account
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
