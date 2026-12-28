import type { UserRole } from '../types';

export type MarketplaceRole = 'ADMIN' | 'INSTRUCTOR' | 'LEARNER';

export const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Platform Administrator',
  PLATFORM_ADMIN: 'Platform Administrator',
  INSTRUCTOR: 'Instructor',
  LEARNER: 'Learner',
  STUDENT: 'Learner',
  INDEPENDENT_LEARNER: 'Learner',
  INSTITUTION_ADMIN: 'Institution Administrator (Legacy)',
};

export function normalizeRole(role?: string | null): MarketplaceRole {
  if (!role) return 'LEARNER';
  const upper = role.trim().toUpperCase();
  if (upper === 'ADMIN' || upper === 'PLATFORM_ADMIN') return 'ADMIN';
  if (upper === 'INSTRUCTOR') return 'INSTRUCTOR';
  // Former INSTITUTION_ADMIN is never automatically promoted to ADMIN.
  return 'LEARNER';
}

export function roleMatchesAllowed(activeRole: string | undefined, allowedRoles: readonly UserRole[]): boolean {
  if (!activeRole) return false;
  if (allowedRoles.includes(activeRole as UserRole)) return true;
  if (activeRole === 'INSTITUTION_ADMIN') return false;

  const canonical = normalizeRole(activeRole);
  return allowedRoles.some(allowed => {
    if (allowed === 'INSTITUTION_ADMIN') return false;
    return normalizeRole(allowed) === canonical;
  });
}

export function getRoleDashboardPage(role?: string | null): 'admin-dashboard' | 'teacher-studio' | 'learner-dashboard' {
  const canonical = normalizeRole(role);
  if (canonical === 'ADMIN') return 'admin-dashboard';
  if (canonical === 'INSTRUCTOR') return 'teacher-studio';
  return 'learner-dashboard';
}

export function getRoleLabel(role?: string | null): string {
  if (!role) return 'Learner';
  return ROLE_LABELS[role] || role.replace(/_/g, ' ');
}
