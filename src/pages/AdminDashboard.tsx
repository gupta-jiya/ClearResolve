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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Building2,
  Settings,
  FileText,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  LogOut,
  Shield,
  BarChart3,
  ArrowUpDown,
  Calendar,
  AlertCircle,
  CheckSquare,
  List,
  Clock3,
  Menu,
  X,
} from "lucide-react";
import { fetchAllComplaints } from "@/services/complaints";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import {
  sortComplaints,
  getSortIcon,
  getSortDescription,
  type SortBy,
  type SortOrder,
} from "@/utils/sorting";
import {
  calculateComplaintStats,
  calculateResolutionRate,
} from "@/utils/stats";
import {
  getPriorityColor,
  getStatusColor,
  getStatusDisplayText,
} from "@/utils/colors";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signOut } = useAuth();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<SortBy>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const data = await fetchAllComplaints();
        setComplaints(data || []);
        console.log("complaints", data);
      } catch (error) {
        console.error("Error fetching complaints:", error);
        toast({
          title: "Error",
          description: "Failed to load complaints",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadComplaints();
  }, [toast]);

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
          description: "You have been logged out.",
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
  const sortedComplaints = sortComplaints(complaints, sortBy, sortOrder);
  const recentComplaints = sortedComplaints.slice(0, 5);
  const allComplaints = sortedComplaints;

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex items-center justify-center'>
        <div className='text-center animate-pulse'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4'></div>
          <p className='text-muted-foreground'>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  const renderComplaintsList = (
    complaintsList: any[],
    title: string,
    description: string
  ) => (
    <Card className='lg:col-span-2 shadow-large animate-fade-in'>
      <CardHeader>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
          <div className='flex items-center space-x-2'>
            <AlertTriangle className='h-5 w-5 text-primary' />
            <span className='font-semibold'>{title}</span>
          </div>
          <div className='flex items-center space-x-2'>
            <Select
              value={sortBy}
              onValueChange={(value: SortBy) => setSortBy(value)}>
              <SelectTrigger className='w-32 h-8'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='date'>Date</SelectItem>
                <SelectItem value='priority'>Priority</SelectItem>
                <SelectItem value='status'>Status</SelectItem>
                <SelectItem value='title'>Title</SelectItem>
                <SelectItem value='user'>User</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant='outline'
              size='sm'
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className='h-8 px-2 border-primary/30 hover:border-primary/50 hover:bg-primary/5'>
              {(() => {
                const iconName = getSortIcon(sortBy);
                switch (iconName) {
                  case "Calendar":
                    return <Calendar className='h-4 w-4' />;
                  case "AlertCircle":
                    return <AlertCircle className='h-4 w-4' />;
                  case "CheckSquare":
                    return <CheckSquare className='h-4 w-4' />;
                  case "FileText":
                    return <FileText className='h-4 w-4' />;
                  case "Users":
                    return <Users className='h-4 w-4' />;
                  default:
                    return <ArrowUpDown className='h-4 w-4' />;
                }
              })()}
            </Button>
          </div>
        </div>
        <CardDescription>
          {description} • {getSortDescription(sortBy, sortOrder)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          {complaintsList.length === 0 ? (
            <div className='text-center py-12 animate-fade-in'>
              <AlertTriangle className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
              <h3 className='text-lg font-semibold text-foreground mb-2'>
                No complaints found
              </h3>
              <p className='text-muted-foreground'>
                There are no complaints to display.
              </p>
            </div>
          ) : (
            complaintsList.map((complaint, index) => (
              <div
                key={complaint.id}
                className='border border-border rounded-lg p-4 hover:bg-muted/30 transition-all duration-300 hover:scale-[1.02] animate-fade-in cursor-pointer shadow-soft hover:shadow-medium'
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => navigate("/admin/panel")}>
                <div className='flex items-start justify-between'>
                  <div className='flex-1'>
                    <div className='flex flex-wrap items-center gap-2 mb-2'>
                      <h3 className='font-semibold text-foreground hover:text-primary transition-colors text-sm sm:text-base'>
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
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground'>
                      <div>
                        <span className='font-medium'>User:</span>{" "}
                        {complaint.profiles?.full_name ||
                          complaint.profiles?.email}
                      </div>
                      <div>
                        <span className='font-medium'>Category:</span>{" "}
                        {complaint.category}
                      </div>
                      <div>
                        <span className='font-medium'>Location:</span>{" "}
                        {complaint.location}
                      </div>
                      <div>
                        <span className='font-medium'>Date:</span>{" "}
                        {new Date(complaint.created_at).toLocaleDateString()}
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
  );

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
                  REIL Admin
                </h1>
                <p className='text-xs text-primary-foreground/80'>
                  Complaint Management
                </p>
              </div>
              <div className='sm:hidden'>
                <h1 className='text-sm font-semibold text-primary-foreground'>
                  REIL Admin
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className='hidden md:flex items-center space-x-4 animate-slide-in-right'>
              <div className='flex items-center space-x-2 text-primary-foreground'>
                <Shield className='h-4 w-4' />
                <span className='text-sm'>Administrator</span>
              </div>
              <Button
                variant='outline'
                size='sm'
                onClick={() => navigate("/admin/panel")}
                className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105'>
                <Settings className='h-4 w-4 mr-2' />
                Manage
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
                <div className='flex items-center space-x-2 text-primary-foreground'>
                  <Shield className='h-4 w-4' />
                  <span className='text-sm'>Administrator</span>
                </div>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => {
                    navigate("/admin/panel");
                    setMobileMenuOpen(false);
                  }}
                  className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105 justify-start'>
                  <Settings className='h-4 w-4 mr-2' />
                  Manage Complaints
                </Button>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={handleLogout}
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
            Admin Dashboard
          </h2>
          <p className='text-sm sm:text-base text-muted-foreground'>
            Overview of complaint management system
          </p>
        </div>

        {/* Statistics Cards */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8'>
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

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in'>
            <CardContent className='p-2 sm:p-3'>
              <div className='flex items-center space-x-2'>
                <div className='bg-muted/10 p-1.5 sm:p-2 rounded-lg'>
                  <TrendingUp className='h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground' />
                </div>
                <div>
                  <h3 className='text-lg sm:text-xl font-bold text-muted-foreground'>
                    {stats.closed}
                  </h3>
                  <p className='text-xs text-muted-foreground'>Closed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 animate-fade-in'>
            <CardContent className='p-2 sm:p-3'>
              <div className='flex items-center space-x-2'>
                <div className='bg-accent/10 p-1.5 sm:p-2 rounded-lg'>
                  <BarChart3 className='h-4 w-4 sm:h-5 sm:w-5 text-accent' />
                </div>
                <div>
                  <h3 className='text-lg sm:text-xl font-bold text-accent'>
                    {stats.today}
                  </h3>
                  <p className='text-xs text-muted-foreground'>Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6'>
          {/* Complaints Tabs */}
          <Tabs defaultValue='recent' className='lg:col-span-2'>
            <TabsList className='grid w-full grid-cols-2'>
              <TabsTrigger
                value='recent'
                className='flex items-center space-x-2'>
                <Clock3 className='h-4 w-4' />
                <span>Recent (5)</span>
              </TabsTrigger>
              <TabsTrigger value='all' className='flex items-center space-x-2'>
                <List className='h-4 w-4' />
                <span>All ({allComplaints.length})</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value='recent' className='mt-6'>
              {renderComplaintsList(
                recentComplaints,
                "Recent Complaints",
                "Latest 5 complaints requiring attention"
              )}
            </TabsContent>

            <TabsContent value='all' className='mt-6'>
              {renderComplaintsList(
                allComplaints,
                "All Complaints",
                `All ${allComplaints.length} complaints in the system`
              )}
            </TabsContent>
          </Tabs>

          {/* Quick Stats */}
          <Card className='shadow-large animate-fade-in'>
            <CardHeader>
              <CardTitle className='flex items-center space-x-2'>
                <BarChart3 className='h-5 w-5 text-primary' />
                <span>Quick Stats</span>
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-6'>
              <div>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-muted-foreground'>
                    Resolution Rate
                  </span>
                  <span className='font-semibold'>
                    {calculateResolutionRate(stats)}%
                  </span>
                </div>
                <div className='w-full bg-muted h-2 rounded-full overflow-hidden'>
                  <div
                    className='bg-success h-2 rounded-full transition-all duration-1000 ease-out'
                    style={{
                      width: `${calculateResolutionRate(stats)}%`,
                    }}></div>
                </div>
              </div>

              <div>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-muted-foreground'>
                    Pending Issues
                  </span>
                  <span className='font-semibold text-destructive'>
                    {stats.pending}
                  </span>
                </div>
              </div>

              <div>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-muted-foreground'>
                    In Progress
                  </span>
                  <span className='font-semibold text-warning'>
                    {stats.inProgress}
                  </span>
                </div>
              </div>

              <div>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-muted-foreground'>
                    Resolved
                  </span>
                  <span className='font-semibold text-success'>
                    {stats.resolved}
                  </span>
                </div>
              </div>

              <div>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-muted-foreground'>Closed</span>
                  <span className='font-semibold'>{stats.closed}</span>
                </div>
              </div>

              <Button
                className='w-full bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/80 transition-all hover:scale-105 shadow-medium'
                onClick={() => navigate("/admin/panel")}>
                <Settings className='h-4 w-4 mr-2' />
                Manage Complaints
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
