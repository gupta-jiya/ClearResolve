import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  FileText,
  AlertTriangle,
  Clock,
  CheckCircle,
  Plus,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { getUserProfile } from "@/services/profiles";
import { fetchUserComplaints } from "@/services/complaints";
import {
  calculateComplaintStats,
  calculateResolutionRate,
} from "@/utils/stats";
import {
  getPriorityColor,
  getStatusColor,
  getStatusDisplayText,
} from "@/utils/colors";

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        if (user?.id) {
          const [complaintsData, profileData] = await Promise.all([
            fetchUserComplaints(user.id),
            getUserProfile(user.id),
          ]);
          setComplaints(complaintsData || []);
          setUserProfile(profileData);
        }
      } catch (error) {
        console.error("Error loading data:", error);
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user, toast]);

  const handleLogout = async () => {
    try {
      const result = await signOut();
      if (result?.error) {
        toast({
          title: "Error",
          description: "Failed to logout. Please try again.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Logged Out",
          description: "You have been successfully logged out.",
        });
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      });
    }
  };

  const stats = calculateComplaintStats(complaints);

  const getPriorityColor = (priority: string) => {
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

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-red-500 text-white";
      case "in_progress":
        return "bg-yellow-500 text-white";
      case "resolved":
        return "bg-green-500 text-white";
      case "closed":
        return "bg-gray-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusDisplayText = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "Open";
      case "in_progress":
        return "In Progress";
      case "resolved":
        return "Resolved";
      case "closed":
        return "Closed";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex items-center justify-center'>
        <div className='text-center animate-pulse'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4'></div>
          <p className='text-muted-foreground'>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10'>
      {/* Header */}
      <header className='bg-gradient-to-r from-primary to-accent shadow-large backdrop-blur-sm'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16'>
            {/* Logo and Title */}
            <div className='flex items-center space-x-3 animate-slide-in-right'>
              <Building2 className='h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground' />
              <div className='hidden sm:block'>
                <h1 className='text-lg font-semibold text-primary-foreground'>
                  REIL Complaint Hub
                </h1>
                <p className='text-xs text-primary-foreground/80'>
                  Welcome back, {userProfile?.full_name}
                </p>
              </div>
              <div className='sm:hidden'>
                <h1 className='text-sm font-semibold text-primary-foreground'>
                  REIL Hub
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className='hidden md:flex items-center space-x-4 animate-slide-in-right'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => navigate("/submit-complaint")}
                className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105'>
                <Plus className='h-4 w-4 mr-2' />
                New Complaint
              </Button>
              <Button
                variant='outline'
                size='sm'
                onClick={handleLogout}
                className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105'>
                <LogOut className='h-4 w-4 mr-2' />
                Logout
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className='md:hidden'>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className='text-primary-foreground hover:bg-primary-foreground/10'>
                {mobileMenuOpen ? (
                  <X className='h-5 w-5' />
                ) : (
                  <Menu className='h-5 w-5' />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className='md:hidden border-t border-primary-foreground/20 py-4 animate-slide-in-right'>
              <div className='flex flex-col space-y-3'>
                <div className='text-primary-foreground text-sm'>
                  Welcome, {user?.email}
                </div>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => {
                    navigate("/submit-complaint");
                    setMobileMenuOpen(false);
                  }}
                  className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105 justify-start'>
                  <Plus className='h-4 w-4 mr-2' />
                  New Complaint
                </Button>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105 justify-start'>
                  <LogOut className='h-4 w-4 mr-2' />
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8'>
        {/* Page Title */}
        <div className='mb-6 sm:mb-8 animate-fade-in'>
          <h2 className='text-2xl sm:text-3xl font-bold text-foreground'>
            My Complaints
          </h2>
          <p className='text-sm sm:text-base text-muted-foreground'>
            Track and manage your submitted complaints
          </p>
        </div>

        {/* Statistics Cards */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8'>
          <Card className='shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in'>
            <CardContent className='p-2 sm:p-3'>
              <div className='flex items-center space-x-2'>
                <div className='bg-primary/10 p-1.5 sm:p-2 rounded-lg'>
                  <FileText className='h-4 w-4 sm:h-5 sm:w-5 text-primary' />
                </div>
                <div>
                  <h3 className='text-lg sm:text-xl font-bold text-primary'>
                    {stats.total}
                  </h3>
                  <p className='text-xs text-muted-foreground'>Total</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in'>
            <CardContent className='p-2 sm:p-3'>
              <div className='flex items-center space-x-2'>
                <div className='bg-destructive/10 p-1.5 sm:p-2 rounded-lg'>
                  <AlertTriangle className='h-4 w-4 sm:h-5 sm:w-5 text-destructive' />
                </div>
                <div>
                  <h3 className='text-lg sm:text-xl font-bold text-destructive'>
                    {stats.pending}
                  </h3>
                  <p className='text-xs text-muted-foreground'>Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in'>
            <CardContent className='p-2 sm:p-3'>
              <div className='flex items-center space-x-2'>
                <div className='bg-warning/10 p-1.5 sm:p-2 rounded-lg'>
                  <Clock className='h-4 w-4 sm:h-5 sm:w-5 text-warning' />
                </div>
                <div>
                  <h3 className='text-lg sm:text-xl font-bold text-warning'>
                    {stats.inProgress}
                  </h3>
                  <p className='text-xs text-muted-foreground'>In Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in'>
            <CardContent className='p-2 sm:p-3'>
              <div className='flex items-center space-x-2'>
                <div className='bg-success/10 p-1.5 sm:p-2 rounded-lg'>
                  <CheckCircle className='h-4 w-4 sm:h-5 sm:w-5 text-success' />
                </div>
                <div>
                  <h3 className='text-lg sm:text-xl font-bold text-success'>
                    {stats.resolved}
                  </h3>
                  <p className='text-xs text-muted-foreground'>Resolved</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Complaints List */}
        <Card className='shadow-large animate-fade-in'>
          <CardHeader>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
              <div className='flex items-center space-x-2'>
                <AlertTriangle className='h-5 w-5 text-primary' />
                <span className='font-semibold'>My Complaints</span>
              </div>
              <Button
                onClick={() => navigate("/submit-complaint")}
                className='bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/80 transition-all hover:scale-105 shadow-medium'>
                <Plus className='h-4 w-4 mr-2' />
                Submit New Complaint
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {complaints.length === 0 ? (
                <div className='text-center py-12 animate-fade-in'>
                  <FileText className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
                  <h3 className='text-lg font-semibold text-foreground mb-2'>
                    No complaints yet
                  </h3>
                  <p className='text-muted-foreground mb-4'>
                    You haven't submitted any complaints yet.
                  </p>
                  <Button
                    onClick={() => navigate("/submit-complaint")}
                    className='bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/80 transition-all hover:scale-105 shadow-medium'>
                    <Plus className='h-4 w-4 mr-2' />
                    Submit Your First Complaint
                  </Button>
                </div>
              ) : (
                complaints.map((complaint, index) => (
                  <div
                    key={complaint.id}
                    className='border border-border rounded-lg p-4 hover:bg-muted/30 transition-all duration-300 hover:scale-[1.02] animate-fade-in shadow-soft hover:shadow-medium'
                    style={{ animationDelay: `${index * 100}ms` }}>
                    <div className='flex items-start justify-between'>
                      <div className='flex-1'>
                        <div className='flex flex-wrap items-center gap-2 mb-2'>
                          <h3 className='font-semibold text-foreground text-sm sm:text-base'>
                            {complaint.title}
                          </h3>
                          <Badge
                            className={`text-xs ${getPriorityColor(
                              complaint.priority
                            )}`}>
                            {complaint.priority}
                          </Badge>
                          <Badge
                            className={`text-xs ${getStatusColor(
                              complaint.status
                            )}`}>
                            {getStatusDisplayText(complaint.status)}
                          </Badge>
                        </div>
                        <p className='text-muted-foreground mb-3 text-sm'>
                          {complaint.description}
                        </p>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground'>
                          <div>
                            <span className='font-medium'>Category:</span>{" "}
                            {complaint.category}
                          </div>
                          <div>
                            <span className='font-medium'>Location:</span>{" "}
                            {complaint.location}
                          </div>
                          <div>
                            <span className='font-medium'>Submitted:</span>{" "}
                            {new Date(
                              complaint.created_at
                            ).toLocaleDateString()}
                          </div>
                          <div>
                            <span className='font-medium'>Last Updated:</span>{" "}
                            {new Date(
                              complaint.updated_at
                            ).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;
