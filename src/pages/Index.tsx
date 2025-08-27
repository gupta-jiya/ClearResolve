import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2, Shield, FileText, Users, ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10'>
      {/* Header */}
      <header className='bg-gradient-to-r from-primary to-accent shadow-large backdrop-blur-sm'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16'>
            <div className='flex items-center space-x-3 animate-slide-in-right'>
              <Building2 className='h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground' />
              <div className='hidden sm:block'>
                <h1 className='text-lg font-semibold text-primary-foreground'>
                  RAJASTHAN ELECTRONICS
                </h1>
                <p className='text-xs text-primary-foreground/80'>
                  & INSTRUMENTS LIMITED
                </p>
              </div>
              <div className='sm:hidden'>
                <h1 className='text-sm font-semibold text-primary-foreground'>
                  REIL
                </h1>
              </div>
            </div>
            <Button
              onClick={() => navigate("/login")}
              className='bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all hover:scale-105 shadow-medium'>
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16'>
        <div className='text-center mb-8 sm:mb-12'>
          <div className='flex justify-center mb-4 sm:mb-6'>
            <div className='bg-gradient-to-br from-primary to-accent p-4 sm:p-6 rounded-3xl shadow-large'>
              <FileText className='h-8 w-8 sm:h-12 sm:w-12 text-primary-foreground' />
            </div>
          </div>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4'>
            Complaint Registration System
          </h1>
          <p className='text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4'>
            A professional platform for submitting, tracking, and managing
            complaints efficiently. Designed for transparency and quick
            resolution.
          </p>
        </div>

        {/* Feature Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-12'>
          <Card className='shadow-medium hover:shadow-large transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm hover:scale-105 animate-fade-in'>
            <CardHeader className='text-center'>
              <div className='bg-primary/10 p-3 sm:p-4 rounded-2xl w-fit mx-auto mb-3 sm:mb-4'>
                <FileText className='h-6 w-6 sm:h-8 sm:w-8 text-primary' />
              </div>
              <CardTitle className='text-lg sm:text-xl'>
                Easy Submission
              </CardTitle>
              <CardDescription className='text-sm'>
                Submit complaints quickly with our intuitive form interface
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm hover:scale-105 animate-fade-in'>
            <CardHeader className='text-center'>
              <div className='bg-success/10 p-3 sm:p-4 rounded-2xl w-fit mx-auto mb-3 sm:mb-4'>
                <Users className='h-6 w-6 sm:h-8 sm:w-8 text-success' />
              </div>
              <CardTitle className='text-lg sm:text-xl'>
                Real-time Tracking
              </CardTitle>
              <CardDescription className='text-sm'>
                Monitor the status and progress of your complaints in real-time
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className='shadow-medium hover:shadow-large transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm hover:scale-105 animate-fade-in'>
            <CardHeader className='text-center'>
              <div className='bg-warning/10 p-3 sm:p-4 rounded-2xl w-fit mx-auto mb-3 sm:mb-4'>
                <Shield className='h-6 w-6 sm:h-8 sm:w-8 text-warning' />
              </div>
              <CardTitle className='text-lg sm:text-xl'>
                Secure & Professional
              </CardTitle>
              <CardDescription className='text-sm'>
                Enterprise-grade security with professional complaint management
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* CTA Section */}
        <div className='text-center'>
          <Button
            size='lg'
            onClick={() => navigate("/login")}
            className='bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/80 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 shadow-medium hover:shadow-large transition-all duration-200 hover:scale-105'>
            Get Started
            <ArrowRight className='ml-2 h-4 w-4 sm:h-5 sm:w-5' />
          </Button>
          <p className='text-xs sm:text-sm text-muted-foreground mt-4'>
            Access your account to submit or manage complaints
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className='bg-muted/30 mt-8 sm:mt-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8'>
          <div className='text-center'>
            <p className='text-xs sm:text-sm text-muted-foreground'>
              © 2024 Rajasthan Electronics & Instruments Limited. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
