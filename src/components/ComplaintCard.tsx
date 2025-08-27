import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  MapPin,
  Calendar,
} from "lucide-react";

interface ComplaintCardProps {
  complaint: {
    id: string;
    title: string;
    category: string;
    priority: string;
    status: string;
    location: string;
    description: string;
    created_at: string;
    response?: string;
  };
  showActions?: boolean;
  onAction?: (complaint: any) => void;
}

const ComplaintCard = ({
  complaint,
  showActions = false,
  onAction,
}: ComplaintCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "resolved":
        return <CheckCircle className='h-4 w-4' />;
      case "in progress":
        return <Clock className='h-4 w-4' />;
      default:
        return <AlertTriangle className='h-4 w-4' />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "resolved":
        return "bg-success text-success-foreground";
      case "in progress":
        return "bg-warning text-warning-foreground";
      default:
        return "bg-destructive text-destructive-foreground";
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

  return (
    <Card className='shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-[1.02] animate-fade-in group'>
      <CardHeader className='pb-3'>
        <div className='flex items-start justify-between'>
          <div className='space-y-2'>
            <CardTitle className='text-lg font-semibold text-foreground group-hover:text-primary transition-colors'>
              {complaint.title}
            </CardTitle>
            <div className='flex items-center space-x-2'>
              <Badge variant='outline' className='text-xs'>
                {complaint.category}
              </Badge>
              <Badge
                className={`text-xs ${getPriorityColor(complaint.priority)}`}>
                {complaint.priority}
              </Badge>
              <Badge className={`text-xs ${getStatusColor(complaint.status)}`}>
                <div className='flex items-center space-x-1'>
                  {getStatusIcon(complaint.status)}
                  <span>{complaint.status}</span>
                </div>
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        <p className='text-sm text-muted-foreground line-clamp-3'>
          {complaint.description}
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground'>
          <div className='flex items-center space-x-2'>
            <MapPin className='h-4 w-4 text-primary' />
            <span>{complaint.location}</span>
          </div>
          <div className='flex items-center space-x-2'>
            <Calendar className='h-4 w-4 text-primary' />
            <span>{new Date(complaint.created_at).toLocaleDateString()}</span>
          </div>
        </div>

        {complaint.response && (
          <div className='bg-muted/50 p-3 rounded-lg border-l-4 border-primary animate-slide-in-right'>
            <div className='flex items-center space-x-2 mb-2'>
              <FileText className='h-4 w-4 text-primary' />
              <span className='font-medium text-sm'>Response</span>
            </div>
            <p className='text-sm text-muted-foreground'>
              {complaint.response}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ComplaintCard;
