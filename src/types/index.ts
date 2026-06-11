export type UserRole = 'jobseeker' | 'company';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  avatar: string;
  phone?: string;
  email?: string;
}

export interface Job {
  id: string;
  title: string;
  salaryMin: number;
  salaryMax: number;
  salaryType: 'monthly' | 'yearly' | 'daily';
  city: string;
  district: string;
  address: string;
  experience: string;
  education: string;
  tags: string[];
  description: string;
  benefits: string[];
  companyId: string;
  companyName: string;
  companyLogo: string;
  companySize: string;
  companyIndustry: string;
  publishTime: string;
  isHot?: boolean;
  isUrgent?: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  jobSeekerId: string;
  jobSeekerName: string;
  jobSeekerAvatar: string;
  companyId: string;
  status: 'pending' | 'viewed' | 'interview' | 'passed' | 'rejected';
  applyTime: string;
  resumeId?: string;
}

export interface Resume {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  gender: 'male' | 'female';
  age: number;
  phone: string;
  email: string;
  city: string;
  workYears: number;
  education: string;
  currentStatus: string;
  workExperience: WorkExperience[];
  educationExperience: EducationExperience[];
  skills: string[];
  expectedSalaryMin: number;
  expectedSalaryMax: number;
  expectedCity: string;
  expectedPosition: string;
  selfIntroduction: string;
  attachmentUrl?: string;
  updateTime: string;
}

export interface WorkExperience {
  id: string;
  companyName: string;
  position: string;
  startTime: string;
  endTime: string;
  description: string;
}

export interface EducationExperience {
  id: string;
  schoolName: string;
  major: string;
  education: string;
  startTime: string;
  endTime: string;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  targetUser: {
    id: string;
    name: string;
    avatar: string;
    companyName?: string;
    position?: string;
  };
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  type: 'text' | 'job_card' | 'system';
  content: string;
  job?: Job;
  sendTime: string;
  isRead: boolean;
}

export interface Interview {
  id: string;
  jobId: string;
  jobTitle: string;
  jobSeekerId: string;
  jobSeekerName: string;
  jobSeekerAvatar: string;
  companyId: string;
  companyName: string;
  interviewer: string;
  interviewTime: string;
  duration: number;
  location: string;
  type: 'onsite' | 'online' | 'phone';
  status: 'scheduled' | 'rescheduled' | 'completed' | 'cancelled' | 'no_show';
  result?: 'passed' | 'failed' | 'pending';
  notes?: string;
  reminder: boolean;
  round: number;
}

export interface FilterOption {
  label: string;
  value: string;
}
