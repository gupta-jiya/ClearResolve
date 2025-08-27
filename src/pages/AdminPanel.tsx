import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Building2,
  ArrowLeft,
  Search,
  Filter,
  Edit,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  MapPin,
  Calendar,
  FileText,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  fetchAllComplaints,
  updateComplaintStatus,
} from "@/services/complaints";

const AdminPanel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("user");

  console.log("selectedComplaint", selectedComplaint);

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      const data = await fetchAllComplaints();
      setComplaints(data || []);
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

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case "resolved":
        return <CheckCircle className='h-4 w-4' />;
      case "in_progress":
        return <Clock className='h-4 w-4' />;
      case "open":
        return <AlertTriangle className='h-4 w-4' />;
      case "closed":
        return <CheckCircle className='h-4 w-4' />;
      default:
        return <Clock className='h-4 w-4' />;
    }
  };

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.profiles?.email
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      complaint.id?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ||
      complaint.status?.toLowerCase() === filterStatus.toLowerCase();
    const matchesCategory =
      filterCategory === "all" ||
      complaint.category?.toLowerCase() === filterCategory.toLowerCase();

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const updateComplaintStatusHandler = async (
    complaintId: string,
    newStatus: string,
    response?: string,
    assignedTo?: string,
    title?: string
  ) => {
    try {
      await updateComplaintStatus(complaintId, {
        status: newStatus,
        ...(response && { response }),
        ...(assignedTo && { assigned_to: assignedTo }),
      });

      // Update local state
      setComplaints((prev) =>
        prev.map((complaint) =>
          complaint.id === complaintId
            ? {
                ...complaint,
                status: newStatus,
                response,
                assigned_to: assignedTo,
              }
            : complaint
        )
      );

      toast({
        title: "Complaint Updated",
        description: `Complaint ${title} status updated to ${newStatus}`,
      });

      setIsEditDialogOpen(false);
      setSelectedComplaint(null);
    } catch (error) {
      console.error("Error updating complaint:", error);
      toast({
        title: "Error",
        description: "Failed to update complaint",
        variant: "destructive",
      });
    }
  };

  const viewComplaint = (complaint: any) => {
    setSelectedComplaint(complaint);
  };

  const editComplaint = (complaint: any) => {
    setSelectedComplaint(complaint);
    setIsEditDialogOpen(true);
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center'>
        <div className='text-center animate-pulse'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4'></div>
          <p className='text-muted-foreground'>Loading complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10'>
      {/* Header */}
      <header className='bg-gradient-primary shadow-soft backdrop-blur-sm'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16'>
            <div className='flex items-center space-x-3 animate-slide-in-right'>
              <Building2 className='h-8 w-8 text-primary-foreground' />
              <div>
                <h1 className='text-lg font-semibold text-primary-foreground'>
                  REIL Admin
                </h1>
                <p className='text-xs text-primary-foreground/80'>
                  Complaint Management Panel
                </p>
              </div>
            </div>
            <Button
              variant='outline'
              size='sm'
              onClick={() => navigate("/admin")}
              className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105 animate-slide-in-right'>
              <ArrowLeft className='h-4 w-4 mr-2' />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {/* Page Title & Filters */}
        <div className='mb-8 animate-fade-in'>
          <h2 className='text-3xl font-bold text-foreground mb-4'>
            Complaint Management
          </h2>

          <div className='flex flex-col md:flex-row gap-4'>
            <div className='flex-1'>
              <div className='relative'>
                <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
                <Input
                  placeholder='Search complaints...'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className='pl-10 transition-all focus:scale-[1.02]'
                />
              </div>
            </div>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className='w-full md:w-[180px] transition-all hover:scale-105'>
                <SelectValue placeholder='Filter by status' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Status</SelectItem>
                <SelectItem value='open'>Open</SelectItem>
                <SelectItem value='in_progress'>In Progress</SelectItem>
                <SelectItem value='resolved'>Resolved</SelectItem>
                <SelectItem value='closed'>Closed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className='w-full md:w-[180px] transition-all hover:scale-105'>
                <SelectValue placeholder='Filter by category' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Categories</SelectItem>
                <SelectItem value='technical'>Technical</SelectItem>
                <SelectItem value='hardware'>Hardware</SelectItem>
                <SelectItem value='software'>Software</SelectItem>
                <SelectItem value='facilities'>Facilities</SelectItem>
                <SelectItem value='other'>Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Complaints Table */}
        <Card className='shadow-medium animate-fade-in'>
          <CardHeader>
            <CardTitle className='flex items-center justify-between'>
              <span>Complaints ({filteredComplaints.length})</span>
              <Filter className='h-5 w-5 text-muted-foreground' />
            </CardTitle>
            <CardDescription>
              Manage and track all complaints in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {filteredComplaints.map((complaint, index) => (
                <div
                  key={complaint.id}
                  className='border border-border rounded-lg p-4 hover:bg-muted/30 transition-all duration-300 hover:scale-[1.02] animate-fade-in group'
                  style={{ animationDelay: `${index * 50}ms` }}>
                  <div className='flex items-start justify-between'>
                    <div className='flex-1'>
                      <div className='flex items-center space-x-3 mb-3'>
                        <h3 className='font-semibold text-foreground group-hover:text-primary transition-colors'>
                          {complaint.title}
                        </h3>
                        <Badge variant='outline' className='text-xs'>
                          {complaint.id?.slice(-8)}
                        </Badge>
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
                          <div className='flex items-center space-x-1'>
                            {getStatusIcon(complaint.status)}
                            <span>
                              {complaint.status === "in_progress"
                                ? "In Progress"
                                : complaint.status.charAt(0).toUpperCase() +
                                  complaint.status.slice(1)}
                            </span>
                          </div>
                        </Badge>
                      </div>

                      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground mb-3'>
                        <div className='flex items-center space-x-2'>
                          <User className='h-4 w-4 text-primary' />
                          <span>
                            {complaint.profiles?.email || "Unknown User"}
                          </span>
                        </div>
                        <div className='flex items-center space-x-2'>
                          <FileText className='h-4 w-4 text-primary' />
                          <span>{complaint.category}</span>
                        </div>
                        <div className='flex items-center space-x-2'>
                          <Calendar className='h-4 w-4 text-primary' />
                          <span>
                            {new Date(
                              complaint.created_at
                            ).toLocaleDateString()}
                          </span>
                        </div>
                        <div className='flex items-center space-x-2'>
                          <MapPin className='h-4 w-4 text-primary' />
                          <span>{complaint.location}</span>
                        </div>
                        {complaint.assigned_to && (
                          <div className='flex items-center space-x-2'>
                            <User className='h-4 w-4 text-primary' />
                            <span>Assigned: {complaint.assigned_to}</span>
                          </div>
                        )}
                      </div>

                      <p className='text-sm text-muted-foreground mb-3 line-clamp-2'>
                        {complaint.description}
                      </p>

                      {complaint.response && (
                        <div className='bg-muted/50 p-3 rounded-lg border-l-4 border-primary animate-slide-in-right'>
                          <p className='text-sm'>
                            <span className='font-medium'>Response:</span>{" "}
                            {complaint.response}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className='flex space-x-2 ml-4'>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant='outline'
                            size='sm'
                            className='transition-all hover:scale-105'
                            onClick={() => viewComplaint(complaint)}>
                            <Eye className='h-4 w-4' />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className='max-w-2xl'>
                          <DialogHeader>
                            <DialogTitle>
                              Complaint Details - {complaint.id?.slice(-8)}
                            </DialogTitle>
                            <DialogDescription>
                              Full details of the complaint
                            </DialogDescription>
                          </DialogHeader>
                          {selectedComplaint && (
                            <div className='space-y-4'>
                              <div className='grid grid-cols-2 gap-4'>
                                <div>
                                  <Label>Title</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.title}
                                  </p>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <Badge
                                    className={`text-xs mt-1 ${getStatusColor(
                                      selectedComplaint.status
                                    )}`}>
                                    {selectedComplaint.status === "in_progress"
                                      ? "In Progress"
                                      : selectedComplaint.status
                                          .charAt(0)
                                          .toUpperCase() +
                                        selectedComplaint.status.slice(1)}
                                  </Badge>
                                </div>
                                <div>
                                  <Label>User</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.profiles?.full_name ||
                                      "Not provided"}
                                  </p>
                                </div>
                                <div>
                                  <Label>Email</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.profiles?.email ||
                                      "Unknown"}
                                  </p>
                                </div>
                                <div>
                                  <Label>Category</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.category}
                                  </p>
                                </div>
                                <div>
                                  <Label>Priority</Label>
                                  <Badge
                                    className={`text-xs mt-1 ${getPriorityColor(
                                      selectedComplaint.priority
                                    )}`}>
                                    {selectedComplaint.priority}
                                  </Badge>
                                </div>
                                <div>
                                  <Label>Location</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.location}
                                  </p>
                                </div>
                                <div>
                                  <Label>Contact Info</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.contact_info}
                                  </p>
                                </div>
                              </div>
                              <div>
                                <Label>Description</Label>
                                <p className='text-sm mt-1'>
                                  {selectedComplaint.description}
                                </p>
                              </div>
                              {selectedComplaint.response && (
                                <div>
                                  <Label>Response</Label>
                                  <p className='text-sm mt-1'>
                                    {selectedComplaint.response}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <Button
                        variant='outline'
                        size='sm'
                        className='transition-all hover:scale-105'
                        onClick={() => editComplaint(complaint)}>
                        <Edit className='h-4 w-4' />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Edit Complaint Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className='max-w-2xl'>
            <DialogHeader>
              <DialogTitle>
                Update Complaint - {selectedComplaint?.id?.slice(-8)}
              </DialogTitle>
              <DialogDescription>
                Update complaint status and add response
              </DialogDescription>
            </DialogHeader>
            {selectedComplaint && (
              <div className='space-y-4'>
                <div>
                  <Label>Current Status</Label>
                  <Select
                    defaultValue={selectedComplaint.status}
                    onValueChange={(value) =>
                      setSelectedComplaint({
                        ...selectedComplaint,
                        status: value,
                      })
                    }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='open'>Open</SelectItem>
                      <SelectItem value='in_progress'>In Progress</SelectItem>
                      <SelectItem value='resolved'>Resolved</SelectItem>
                      <SelectItem value='closed'>Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Assigned To</Label>
                  <Input
                    placeholder='Assign to team or person...'
                    value={selectedComplaint.assigned_to || ""}
                    onChange={(e) =>
                      setSelectedComplaint({
                        ...selectedComplaint,
                        assigned_to: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <Label>Response/Update</Label>
                  <Textarea
                    placeholder='Add response or update for this complaint...'
                    value={selectedComplaint.response || ""}
                    onChange={(e) =>
                      setSelectedComplaint({
                        ...selectedComplaint,
                        response: e.target.value,
                      })
                    }
                    rows={4}
                  />
                </div>

                <div className='flex justify-end space-x-4'>
                  <Button
                    variant='outline'
                    onClick={() => setIsEditDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() =>
                      updateComplaintStatusHandler(
                        selectedComplaint.id,
                        selectedComplaint.status,
                        selectedComplaint.response,
                        selectedComplaint.assigned_to,
                        selectedComplaint.title
                      )
                    }
                    className='bg-gradient-primary hover:bg-primary-hover transition-all hover:scale-105'>
                    Update Complaint
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminPanel;
