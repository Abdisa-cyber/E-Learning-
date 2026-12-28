import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Award, CheckCircle2, Clock, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../api';
import { Badge, Button, Card, Input } from '../components/ui';

export const BecomeInstructorPage: React.FC = () => {
  const { currentUser, navigate } = useApp();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [existingApp, setExistingApp] = useState<any | null>(null);
  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [expertiseText, setExpertiseText] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  useEffect(() => {
    if (!currentUser) return;
    setLoading(true);
    api.getInstructorApplication()
      .then(res => setExistingApp(res.application || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [currentUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const expertise = expertiseText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    if (expertise.length === 0) {
      toast.error('Please enter at least one area of expertise.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.applyAsInstructor({
        headline: headline.trim(),
        bio: bio.trim(),
        expertise,
        qualifications: qualifications.trim() || undefined,
        portfolioUrl: portfolioUrl.trim() || undefined,
      });
      setExistingApp(res.application);
      toast.success('Application submitted! Our team will review it shortly.');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!currentUser) {
    return (
      <main className="max-w-3xl mx-auto px-5 py-16 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
          <Sparkles size={13} /> Teach on EduSphere
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-4">
          Share your expertise. Earn on every enrollment.
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
          Create structured courses, run live classes, issue verifiable certificates, and earn 85% revenue share directly through your EduSphere account.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="primary" onClick={() => navigate('/register')}>Create Account</Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>Sign In</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-5 py-12">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-3">
          <Award size={13} /> Instructor Application
        </span>
        <h1 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
          Become an EduSphere Instructor
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Teach and learn with the same account. Submit your profile below for platform review.
        </p>
      </div>

      {loading ? (
        <Card className="p-8 text-center text-sm text-slate-500">Checking application status…</Card>
      ) : existingApp && existingApp.status !== 'REJECTED' ? (
        <Card className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              {existingApp.status === 'APPROVED' ? (
                <CheckCircle2 className="text-emerald-600" size={22} />
              ) : (
                <Clock className="text-amber-500" size={22} />
              )}
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{existingApp.headline}</h2>
            </div>
            <Badge variant={existingApp.status === 'APPROVED' ? 'verified' : 'pending'}>
              {existingApp.status}
            </Badge>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{existingApp.bio}</p>
          {existingApp.status === 'APPROVED' && (
            <Button variant="primary" onClick={() => navigate('/teacher-studio')}>
              Open Instructor Studio
            </Button>
          )}
        </Card>
      ) : (
        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {existingApp?.status === 'REJECTED' && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700">
                Your previous application was not approved
                {existingApp.reviewNotes ? `: ${existingApp.reviewNotes}` : '.'} You may submit an updated application below.
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Professional Headline</label>
              <Input
                required
                minLength={5}
                maxLength={120}
                value={headline}
                onChange={e => setHeadline(e.target.value)}
                placeholder="e.g. Senior Full-Stack Engineer & Cloud Architect"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Bio & Teaching Experience</label>
              <textarea
                required
                minLength={20}
                maxLength={2000}
                rows={4}
                value={bio}
                onChange={e => setBio(e.target.value)}
                placeholder="Tell learners about your background and what you want to teach..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Areas of Expertise (comma-separated)</label>
              <Input
                required
                value={expertiseText}
                onChange={e => setExpertiseText(e.target.value)}
                placeholder="TypeScript, React, Distributed Systems"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Qualifications (optional)</label>
                <Input
                  value={qualifications}
                  onChange={e => setQualifications(e.target.value)}
                  placeholder="Degrees, certifications, industry roles"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Portfolio / LinkedIn URL (optional)</label>
                <Input
                  type="url"
                  value={portfolioUrl}
                  onChange={e => setPortfolioUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="pt-2">
              <Button type="submit" variant="primary" disabled={submitting} leftIcon={<Send size={15} />}>
                {submitting ? 'Submitting…' : 'Submit Instructor Application'}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </main>
  );
};
