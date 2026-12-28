import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Target,
  Eye,
  Compass,
  Building2,
  GraduationCap,
  Award,
  BookOpen,
  Video,
  Lock,
  ArrowRight,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  Button,
  Breadcrumb,
  ScrollReveal,
  StaggerRevealGroup,
  StaggerRevealItem,
  alternatingDirection,
  floatingClass,
} from '../components/ui';

const OBJECTIVES = [
  {
    icon: Building2,
    title: 'Multi-Institution Autonomy',
    description:
      'Give secondary schools, TVET institutes, colleges, and universities isolated workspaces with their own branding, faculties, courses, and academic governance.',
  },
  {
    icon: BookOpen,
    title: 'Structured Course Delivery',
    description:
      'Support modular curricula combining video lectures, downloadable documents, learning objectives, and progress tracking inside a distraction-free player.',
  },
  {
    icon: Video,
    title: 'Interactive Live Learning',
    description:
      'Enable synchronous classes with low-latency WebRTC video, Q&A, and real-time attendance records alongside self-paced study materials.',
  },
  {
    icon: ShieldCheck,
    title: 'Assessment Integrity',
    description:
      'Ensure final examinations unlock only after eligibility requirements are satisfied, backed by structured question authoring, grading workflows, and proctoring telemetry.',
  },
  {
    icon: Award,
    title: 'Institution-Issued Credentials',
    description:
      'Empower accredited institutions to serve as the official certificate issuers while EduSphere provides automated PDF generation, recordkeeping, and verification infrastructure.',
  },
  {
    icon: Lock,
    title: 'Secure Access & Privacy',
    description:
      'Maintain strict role-based access control for students, instructors, institution administrators, and platform administrators with tamper-evident audit logging.',
  },
];

const ECOSYSTEM_TIERS = [
  {
    label: 'Secondary & High Schools',
    detail: 'Structured coursework, supervised exams, and institutional oversight for academic programs.',
  },
  {
    label: 'TVET & Vocational Institutes',
    detail: 'Competency-based training modules with verified completion credentials.',
  },
  {
    label: 'Universities & Colleges',
    detail: 'Multi-department course authoring, faculty governance, and branded digital diplomas.',
  },
  {
    label: 'Independent Learners',
    detail: 'Open and accredited courses with personal progress tracking and downloadable certificates.',
  },
];

export const AboutPage: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <div className="min-h-screen bg-canvas text-slate-900 dark:text-slate-100 transition-colors">
      {/* Hero Banner */}
      <section className="relative overflow-hidden hero-navy-animated text-white border-b border-sky-400/20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern-dark opacity-25" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 w-80 h-80 rounded-full bg-cyan-400/15 blur-3xl animate-aurora-1"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumb
            className="mb-6 [&_button]:text-sky-200/85 [&_button:hover]:text-orange-300 [&_span]:text-white [&_svg]:text-sky-300/60"
            items={[
              { label: 'Home', onClick: () => setCurrentPage('landing') },
              { label: 'About EduSphere' },
            ]}
          />

          <motion.div
            initial={{ opacity: 0.01, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-sky-300/30 text-sky-100 text-xs font-bold uppercase tracking-wider mb-5 backdrop-blur-sm">
              <GraduationCap size={14} className="text-cyan-300" />
              <span>About the Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white mb-5">
              Modern Digital Infrastructure for{' '}
              <span className="font-serif italic font-semibold text-sky-200">
                Accredited Education
              </span>
            </h1>

            <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed mb-8">
              EduSphere is a multi-tenant web-based e-learning platform built to connect educational
              institutions, instructors, and learners in a secure, scalable, and verifiable academic
              environment.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setCurrentPage('landing')}
                rightIcon={<ArrowRight size={16} />}
                className="bg-white text-[#07152E] dark:text-white hover:bg-orange-600 hover:text-white dark:hover:bg-orange-500 border-white/80 dark:border-slate-500/70"
              >
                Explore Courses
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setCurrentPage('contact')}
                leftIcon={<Mail size={16} />}
                className="bg-white/10 hover:bg-orange-500/20 text-white border-white/30 hover:border-orange-400"
              >
                Contact Support
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Purpose, Mission & Vision */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <StaggerRevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.14}>
          <StaggerRevealItem direction="left" distance={34} duration={1.15}>
            <div className={`h-full bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-soft card-hover-lift ${floatingClass(0)}`}>
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-sky-300 flex items-center justify-center mb-4">
                <Compass size={22} />
              </div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2.5">Our Purpose</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                To provide a unified academic workspace where institutions deliver structured
                programs, evaluate student mastery fairly, and issue trustworthy digital credentials
                without fragmenting their tools or data.
              </p>
            </div>
          </StaggerRevealItem>

          <StaggerRevealItem direction="up" distance={28} duration={1.15}>
            <div className={`h-full bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-soft card-hover-lift ${floatingClass(1)}`}>
              <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-4">
                <Target size={22} />
              </div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2.5">Our Mission</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                To equip schools, universities, vocational institutes, and independent educators
                with accessible, multilingual, and secure learning technology that raises instructional
                quality and simplifies academic administration.
              </p>
            </div>
          </StaggerRevealItem>

          <StaggerRevealItem direction="right" distance={34} duration={1.15}>
            <div className={`h-full bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-soft card-hover-lift ${floatingClass(2)}`}>
              <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center mb-4">
                <Eye size={22} />
              </div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2.5">Our Vision</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                An interoperable education ecosystem where every learner can complete accredited
                coursework from anywhere and present institution-issued credentials that employers
                and institutions can verify with confidence.
              </p>
            </div>
          </StaggerRevealItem>
        </StaggerRevealGroup>
      </section>

      {/* Educational Objectives */}
      <section className="bg-slate-50/90 dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <ScrollReveal direction="up" distance={22} duration={1.0} className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-2">
              <ShieldCheck size={14} />
              Educational Objectives
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-3">
              Designed Around Institutional &amp; Learner Success
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed m-0">
              Every module in EduSphere supports clear academic workflows, transparent oversight,
              and reliable credentialing.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OBJECTIVES.map((obj, idx) => {
              const Icon = obj.icon;
              return (
                <ScrollReveal
                  key={obj.title}
                  direction={alternatingDirection(idx)}
                  distance={32}
                  duration={1.15}
                  delay={(idx % 3) * 0.1}
                  className="h-full"
                >
                  <div className="h-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-xs card-hover-lift">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-sky-300 flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white mb-2">
                      {obj.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                      {obj.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It Serves & Certification Infrastructure */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <ScrollReveal direction="left" distance={34} duration={1.15}>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-soft">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-300 mb-2">
                <Building2 size={14} />
                Learning Communities
              </span>
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-5">
                Who EduSphere Serves
              </h2>
              <div className="space-y-4">
                {ECOSYSTEM_TIERS.map((tier) => (
                  <div key={tier.label} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-500 dark:text-orange-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-slate-950 dark:text-white">{tier.label}</div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 m-0">
                        {tier.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" distance={34} duration={1.15}>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-soft">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 mb-2">
                <Award size={14} />
                Credential Governance
              </span>
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-3">
                Trusted Institutional Certification
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                On EduSphere, the educational institution is the official issuer of every certificate.
                EduSphere provides the secure generation, storage, and verification infrastructure
                that keeps academic records dependable over time.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200 list-none p-0 mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>Final certificate exams unlock automatically once required course eligibility is met.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>Passing learners automatically receive a PDF certificate with institution branding and unique recordkeeping identifier.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>Certificates are viewed and downloaded directly from <strong>My Certificates</strong> inside the learner dashboard.</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setCurrentPage('institution-register')}
                  rightIcon={<ArrowRight size={15} />}
                >
                  Partner With EduSphere
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setCurrentPage('contact')}
                >
                  Get in Touch
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
