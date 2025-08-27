import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2, Chrome } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Separator } from "@/components/ui/separator";
import { getUserRole } from "@/services/userRoles";

const Login = () => {
  const [credentials, setCredentials] = useState({
    full_name: "",
    email: "",
    password: "",
    phone_number: "",
  });
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const navigate = useNavigate();
  const { user, signUp, signIn, signInWithGoogle } = useAuth();

  useEffect(() => {
    console.log({ user });
    if (user) {
      getUserRole(user.id).then((role) => {
        console.log({ role });
        if (role === "user") {
          navigate("/dashboard");
        } else if (role === "admin") {
          navigate("/admin");
        }
      });
    }
  }, [user, navigate]);

  // Phone number validation
  const validatePhoneNumber = (phone: string) => {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phone) {
      setPhoneError("Phone number is required");
      return false;
    }
    if (!phoneRegex.test(phone)) {
      setPhoneError("Please enter a valid 10-digit phone number");
      return false;
    }
    setPhoneError("");
    return true;
  };

  // Handle phone number input with validation
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numbers
    const numericValue = value.replace(/[^0-9]/g, "");

    // Limit to 10 digits
    const limitedValue = numericValue.slice(0, 10);

    setCredentials((prev) => ({
      ...prev,
      phone_number: limitedValue,
    }));

    // Clear error when user starts typing
    if (phoneError) {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate phone number if in sign up mode
      if (isSignUp && !validatePhoneNumber(credentials.phone_number)) {
        setIsLoading(false);
        return;
      }

      if (isSignUp) {
        await signUp(
          credentials.email,
          credentials.password,
          credentials.full_name,
          credentials.phone_number
        );
      } else {
        await signIn(credentials.email, credentials.password);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex items-center justify-center p-4'>
      <div className='w-full max-w-md space-y-6 sm:space-y-8'>
        {/* Header */}
        <div className='text-center space-y-4'>
          <div className='flex justify-center'>
            <div className='bg-gradient-to-br from-primary to-accent p-3 sm:p-4 rounded-2xl shadow-medium'>
              <Building2 className='h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground' />
            </div>
          </div>
          <div>
            <h1 className='text-xl sm:text-2xl font-bold text-foreground'>
              RAJASTHAN ELECTRONICS
            </h1>
            <p className='text-base sm:text-lg font-semibold text-primary'>
              & INSTRUMENTS LIMITED
            </p>
            <p className='text-xs sm:text-sm text-muted-foreground mt-2'>
              Complaint Registration System
            </p>
          </div>
        </div>

        {/* Auth Form */}
        <Card className='shadow-large border-0 bg-card/95 backdrop-blur-sm border-primary/20'>
          <CardHeader className='space-y-1 px-4 sm:px-6'>
            <CardTitle className='text-lg sm:text-xl text-center'>
              {isSignUp ? "Create Account" : "Sign In"}
            </CardTitle>
            <CardDescription className='text-center text-sm'>
              {isSignUp
                ? "Create a new account to get started"
                : "Enter your credentials to access the system"}
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4 px-4 sm:px-6 pb-6'>
            <form onSubmit={handleSubmit} className='space-y-4'>
              {isSignUp && (
                <div className='space-y-2'>
                  <Label htmlFor='full_name'>Full Name</Label>
                  <Input
                    id='full_name'
                    type='text'
                    placeholder='Enter your full name'
                    value={credentials.full_name}
                    onChange={(e) =>
                      setCredentials((prev) => ({
                        ...prev,
                        full_name: e.target.value,
                      }))
                    }
                    required
                    className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'
                  />
                </div>
              )}
              <div className='space-y-2'>
                <Label htmlFor='email'>Email</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='Enter your email'
                  value={credentials.email}
                  onChange={(e) =>
                    setCredentials((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  required
                  className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'
                />
              </div>
              {isSignUp && (
                <div className='space-y-2'>
                  <Label htmlFor='phone_number'>Phone Number</Label>
                  <Input
                    id='phone_number'
                    type='tel'
                    placeholder='Enter 10-digit phone number'
                    value={credentials.phone_number}
                    onChange={handlePhoneChange}
                    required
                    maxLength={10}
                    className={`transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20 ${
                      phoneError ? "border-destructive" : ""
                    }`}
                  />
                  {phoneError && (
                    <p className='text-sm text-destructive'>{phoneError}</p>
                  )}
                </div>
              )}
              <div className='space-y-2'>
                <Label htmlFor='password'>Password</Label>
                <Input
                  id='password'
                  type='password'
                  placeholder='Enter your password'
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  required
                  className='transition-all duration-200 focus:shadow-soft focus:border-primary/50 focus:ring-primary/20'
                />
              </div>
              <Button
                type='submit'
                className='w-full bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/80 transition-all duration-200 shadow-medium hover:shadow-large text-primary-foreground'
                disabled={isLoading}>
                {isLoading
                  ? isSignUp
                    ? "Creating Account..."
                    : "Signing In..."
                  : isSignUp
                  ? "Create Account"
                  : "Sign In"}
              </Button>
            </form>

            <div className='relative'>
              <div className='absolute inset-0 flex items-center'>
                <Separator className='w-full' />
              </div>
              <div className='relative flex justify-center text-xs uppercase'>
                <span className='bg-background px-2 text-muted-foreground'>
                  Or continue with
                </span>
              </div>
            </div>

            <Button
              type='button'
              variant='outline'
              className='w-full transition-all duration-200 hover:shadow-soft border-primary/30 hover:border-primary/50 hover:bg-primary/5'
              onClick={handleGoogleLogin}
              disabled={isLoading}>
              <Chrome className='mr-2 h-4 w-4' />
              Google
            </Button>

            <div className='text-center text-sm'>
              <button
                type='button'
                className='text-primary hover:text-primary-hover hover:underline transition-colors'
                onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp
                  ? "Already have an account? Sign in"
                  : "Don't have an account? Sign up"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
