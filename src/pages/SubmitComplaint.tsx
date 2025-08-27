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
import {
  Building2,
  ArrowLeft,
  FileText,
  Send,
  LogOut,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { submitComplaint } from "@/services/complaints";

const SubmitComplaint = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [complaint, setComplaint] = useState({
    title: "",
    category: "",
    priority: "",
    description: "",
    location: "",
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitComplaint({
        userId: user?.id ?? "",
        title: complaint.title,
        category: complaint.category,
        priority: complaint.priority,
        location: complaint.location,
        contact_info: "", // No contact info field in new form
        description: complaint.description,
      });

      toast({
        title: "Complaint Submitted",
        description: "Your complaint has been submitted successfully.",
      });

      navigate("/dashboard");
    } catch (error) {
      console.error("Error submitting complaint:", error);
      toast({
        title: "Error",
        description: "Failed to submit complaint. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                  Submit a new complaint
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
                onClick={() => navigate("/dashboard")}
                className='border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all hover:scale-105'>
                <ArrowLeft className='h-4 w-4 mr-2' />
                Back to Dashboard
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
                onClick={() => navigate("/dashboard")}
                className='text-primary-foreground hover:bg-primary-foreground/10'>
                <ArrowLeft className='h-5 w-5' />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8'>
        {/* Page Title */}
        <div className='mb-6 sm:mb-8 animate-fade-in'>
          <h2 className='text-2xl sm:text-3xl font-bold text-foreground'>
            Submit Complaint
          </h2>
          <p className='text-sm sm:text-base text-muted-foreground'>
            Report an issue or concern to the management
          </p>
        </div>

        {/* Complaint Form */}
        <Card className='shadow-large animate-fade-in'>
          <CardHeader>
            <CardTitle className='flex items-center space-x-2'>
              <AlertTriangle className='h-5 w-5 text-primary' />
              <span>Complaint Details</span>
            </CardTitle>
            <CardDescription>
              Please provide detailed information about your complaint
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
                <div className='space-y-2'>
                  <Label htmlFor='title'>Title *</Label>
                  <Input
                    id='title'
                    type='text'
                    placeholder='Brief description of the issue'
                    value={complaint.title}
                    onChange={(e) =>
                      setComplaint((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    required
                    className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='category'>Category *</Label>
                  <Select
                    value={complaint.category}
                    onValueChange={(value) =>
                      setComplaint((prev) => ({
                        ...prev,
                        category: value,
                      }))
                    }>
                    <SelectTrigger className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'>
                      <SelectValue placeholder='Select category' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='technical'>Technical Issue</SelectItem>
                      <SelectItem value='billing'>Billing Problem</SelectItem>
                      <SelectItem value='service'>Service Quality</SelectItem>
                      <SelectItem value='delivery'>Delivery Issue</SelectItem>
                      <SelectItem value='other'>Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
                <div className='space-y-2'>
                  <Label htmlFor='priority'>Priority *</Label>
                  <Select
                    value={complaint.priority}
                    onValueChange={(value) =>
                      setComplaint((prev) => ({
                        ...prev,
                        priority: value,
                      }))
                    }>
                    <SelectTrigger className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'>
                      <SelectValue placeholder='Select priority' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Low'>Low</SelectItem>
                      <SelectItem value='Medium'>Medium</SelectItem>
                      <SelectItem value='High'>High</SelectItem>
                      <SelectItem value='Critical'>Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='location'>Location *</Label>
                  <Input
                    id='location'
                    type='text'
                    placeholder='Where is the issue located?'
                    value={complaint.location}
                    onChange={(e) =>
                      setComplaint((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    required
                    className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'
                  />
                </div>
              </div>

              <div className='space-y-2'>
                <Label htmlFor='description'>Description *</Label>
                <Textarea
                  id='description'
                  placeholder='Provide detailed description of the issue...'
                  value={complaint.description}
                  onChange={(e) =>
                    setComplaint((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  required
                  rows={6}
                  className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20 resize-none'
                />
              </div>

              <div className='flex flex-col sm:flex-row items-center justify-between gap-4 pt-4'>
                <Button
                  type='button'
                  variant='outline'
                  onClick={() => navigate("/dashboard")}
                  className='w-full sm:w-auto transition-all duration-200 hover:shadow-soft border-primary/30 hover:border-primary/50 hover:bg-primary/5'>
                  <ArrowLeft className='h-4 w-4 mr-2' />
                  Cancel
                </Button>
                <Button
                  type='submit'
                  className='w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/80 transition-all hover:scale-105 shadow-medium text-primary-foreground'
                  disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className='h-4 w-4 mr-2' />
                      Submit Complaint
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SubmitComplaint;
