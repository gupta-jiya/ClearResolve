// Statistics calculation utilities for complaints and dashboard data

export interface ComplaintStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  closed: number;
  today: number;
}

/**
 * Calculate statistics from complaints data
 */
export const calculateComplaintStats = (complaints: any[]): ComplaintStats => {
  const total = complaints.length;
  const pending = complaints.filter(
    (c) => c.status?.toLowerCase() === "open"
  ).length;
  const inProgress = complaints.filter(
    (c) => c.status?.toLowerCase() === "in_progress"
  ).length;
  const resolved = complaints.filter(
    (c) => c.status?.toLowerCase() === "resolved"
  ).length;
  const closed = complaints.filter(
    (c) => c.status?.toLowerCase() === "closed"
  ).length;
  const today = complaints.filter(
    (c) => new Date(c.created_at).toDateString() === new Date().toDateString()
  ).length;

  return { total, pending, inProgress, resolved, closed, today };
};

/**
 * Calculate resolution rate percentage
 */
export const calculateResolutionRate = (stats: ComplaintStats): number => {
  if (stats.total === 0) return 0;
  return Math.round((stats.resolved / stats.total) * 100);
};

/**
 * Get complaints by status
 */
export const getComplaintsByStatus = (complaints: any[], status: string) => {
  return complaints.filter(
    (c) => c.status?.toLowerCase() === status.toLowerCase()
  );
};

/**
 * Get complaints by priority
 */
export const getComplaintsByPriority = (
  complaints: any[],
  priority: string
) => {
  return complaints.filter((c) => c.priority === priority);
};

/**
 * Get complaints from today
 */
export const getTodayComplaints = (complaints: any[]) => {
  const today = new Date().toDateString();
  return complaints.filter(
    (c) => new Date(c.created_at).toDateString() === today
  );
};

/**
 * Get complaints from last N days
 */
export const getComplaintsFromLastDays = (complaints: any[], days: number) => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  return complaints.filter((c) => new Date(c.created_at) >= cutoffDate);
};

export const getPriorityStats = (complaints: any[]) => {
  const priorityStats = {
    Critical: 0,
    High: 0,
    Medium: 0,
    Low: 0,
  };

  complaints.forEach((complaint) => {
    const priority = complaint.priority;
    if (priority && priorityStats.hasOwnProperty(priority)) {
      priorityStats[priority as keyof typeof priorityStats]++;
    }
  });

  return priorityStats;
};
