// Color and styling utilities for complaints and UI elements

/**
 * Get priority color classes for badges and styling
 */
export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Critical":
      return "bg-red-600 text-white";
    case "High":
      return "bg-orange-500 text-white";
    case "Medium":
      return "bg-yellow-500 text-white";
    case "Low":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

/**
 * Get status color classes for badges and styling
 */
export const getStatusColor = (status: string): string => {
  switch (status?.toLowerCase()) {
    case "resolved":
      return "bg-success text-success-foreground";
    case "in_progress":
      return "bg-warning text-warning-foreground";
    case "open":
      return "bg-destructive text-destructive-foreground";
    case "closed":
      return "bg-muted text-muted-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

/**
 * Get status display text (formatted)
 */
export const getStatusDisplayText = (status: string): string => {
  switch (status?.toLowerCase()) {
    case "in_progress":
      return "In Progress";
    case "open":
      return "Open";
    case "resolved":
      return "Resolved";
    case "closed":
      return "Closed";
    default:
      return status?.charAt(0).toUpperCase() + status?.slice(1) || "Unknown";
  }
};

/**
 * Get priority display text (formatted)
 */
export const getPriorityDisplayText = (priority: string): string => {
  switch (priority) {
    case "Critical":
      return "Critical";
    case "High":
      return "High";
    case "Medium":
      return "Medium";
    case "Low":
      return "Low";
    default:
      return priority || "Unknown";
  }
};

/**
 * Get icon color classes for different statuses
 */
export const getStatusIconColor = (status: string): string => {
  switch (status?.toLowerCase()) {
    case "resolved":
      return "text-success";
    case "in_progress":
      return "text-warning";
    case "open":
      return "text-destructive";
    case "closed":
      return "text-muted-foreground";
    default:
      return "text-muted-foreground";
  }
};

/**
 * Get icon color classes for different priorities
 */
export const getPriorityIconColor = (priority: string): string => {
  switch (priority) {
    case "Critical":
      return "text-red-600";
    case "High":
      return "text-orange-500";
    case "Medium":
      return "text-yellow-500";
    case "Low":
      return "text-green-500";
    default:
      return "text-muted-foreground";
  }
};
