// Sorting utilities for complaints and other data

export type SortBy = "date" | "priority" | "status" | "title" | "user";
export type SortOrder = "asc" | "desc";

export interface SortConfig {
  sortBy: SortBy;
  sortOrder: SortOrder;
}

// Priority order mapping
const PRIORITY_ORDER = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
} as const;

// Status order mapping
const STATUS_ORDER = {
  open: 4,
  in_progress: 3,
  resolved: 2,
  closed: 1,
} as const;

/**
 * Sort complaints by various criteria
 */
export const sortComplaints = (
  complaints: any[],
  sortBy: SortBy,
  sortOrder: "asc" | "desc"
) => {
  return [...complaints].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortBy) {
      case "date":
        aValue = new Date(a.created_at);
        bValue = new Date(b.created_at);
        break;
      case "priority":
        aValue = PRIORITY_ORDER[a.priority as keyof typeof PRIORITY_ORDER] || 0;
        bValue = PRIORITY_ORDER[b.priority as keyof typeof PRIORITY_ORDER] || 0;
        break;
      case "status":
        aValue = a.status?.toLowerCase();
        bValue = b.status?.toLowerCase();
        break;
      case "title":
        aValue = a.title?.toLowerCase();
        bValue = b.title?.toLowerCase();
        break;
      case "user":
        aValue =
          a.profiles?.full_name?.toLowerCase() ||
          a.profiles?.email?.toLowerCase();
        bValue =
          b.profiles?.full_name?.toLowerCase() ||
          b.profiles?.email?.toLowerCase();
        break;
      default:
        return 0;
    }

    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
    } else {
      return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
    }
  });
};

/**
 * Get sort icon based on sort criteria
 */
export const getSortIcon = (sortBy: SortBy) => {
  const icons = {
    date: "Calendar",
    priority: "AlertCircle",
    status: "CheckSquare",
    title: "FileText",
    user: "Users",
  } as const;

  return icons[sortBy] || "ArrowUpDown";
};

/**
 * Get readable sort description
 */
export const getSortDescription = (sortBy: SortBy, sortOrder: SortOrder) => {
  const sortLabels = {
    date: "Date",
    priority: "Priority",
    status: "Status",
    title: "Title",
    user: "User",
  } as const;

  const orderLabel = sortOrder === "asc" ? "A-Z" : "Z-A";
  return `Sorted by ${sortLabels[sortBy]} (${orderLabel})`;
};
