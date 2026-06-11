import { Interview, Application } from '@/types';

export const mockInterviews: Interview[] = [
  {
    id: 'i1',
    jobId: '1',
    jobTitle: '高级前端工程师',
    jobSeekerId: 'u1',
    jobSeekerName: '张三',
    jobSeekerAvatar: 'https://picsum.photos/id/64/200/200',
    companyId: 'c1',
    companyName: '阿里巴巴集团',
    interviewer: '张经理',
    interviewTime: '2026-06-13 14:00',
    duration: 60,
    location: '文一西路969号阿里巴巴西溪园区A座3楼会议室301',
    type: 'onsite',
    status: 'scheduled',
    reminder: true,
    round: 1
  },
  {
    id: 'i2',
    jobId: '3',
    jobTitle: '产品经理（电商方向）',
    jobSeekerId: 'u1',
    jobSeekerName: '张三',
    jobSeekerAvatar: 'https://picsum.photos/id/64/200/200',
    companyId: 'c3',
    companyName: '字节跳动',
    interviewer: '王总监',
    interviewTime: '2026-06-12 10:00',
    duration: 45,
    location: '线上视频会议（腾讯会议ID: 123-456-789',
    type: 'online',
    status: 'scheduled',
    reminder: true,
    round: 1
  },
  {
    id: 'i3',
    jobId: '2',
    jobTitle: 'Java后端开发工程师',
    jobSeekerId: 'u2',
    jobSeekerName: '李四',
    jobSeekerAvatar: 'https://picsum.photos/id/91/200/200',
    companyId: 'c2',
    companyName: '网易公司',
    interviewer: '李主管',
    interviewTime: '2026-06-10 15:30',
    duration: 60,
    location: '网商路599号网易大厦B座2楼',
    type: 'onsite',
    status: 'completed',
    result: 'passed',
    notes: '候选人技术扎实，沟通良好，建议进入下一轮',
    reminder: false,
    round: 1
  },
  {
    id: 'i4',
    jobId: '5',
    jobTitle: '数据分析师',
    jobSeekerId: 'u3',
    jobSeekerName: '王五',
    jobSeekerAvatar: 'https://picsum.photos/id/177/200/200',
    companyId: 'c5',
    companyName: '蚂蚁集团',
    interviewer: '陈女士',
    interviewTime: '2026-06-09 09:30',
    duration: 30,
    location: '电话面试',
    type: 'phone',
    status: 'completed',
    result: 'failed',
    notes: 'SQL能力有待提升，暂不匹配',
    reminder: false,
    round: 1
  },
  {
    id: 'i5',
    jobId: '4',
    jobTitle: 'UI设计师',
    jobSeekerId: 'u4',
    jobSeekerName: '赵六',
    jobSeekerAvatar: 'https://picsum.photos/id/338/200/200',
    companyId: 'c4',
    companyName: '海康威视',
    interviewer: '设计主管',
    interviewTime: '2026-06-11 16:00',
    duration: 45,
    location: '莫干山路972号泰嘉园',
    type: 'onsite',
    status: 'cancelled',
    result: undefined,
    notes: '候选人临时有事，已申请改期',
    reminder: false,
    round: 1
  },
  {
    id: 'i6',
    jobId: '1',
    jobTitle: '高级前端工程师',
    jobSeekerId: 'u2',
    jobSeekerName: '刘工程师',
    jobSeekerAvatar: 'https://picsum.photos/id/1027/200/200',
    companyId: 'c1',
    companyName: '阿里巴巴集团',
    interviewer: '技术总监',
    interviewTime: '2026-06-15 10:30',
    duration: 90,
    location: '文一西路969号阿里巴巴西溪园区A座5楼',
    type: 'onsite',
    status: 'scheduled',
    reminder: true,
    round: 2
  }
];

export const mockApplications: Application[] = [
  {
    id: 'a1',
    jobId: '1',
    jobTitle: '高级前端工程师',
    jobSeekerId: 'u1',
    jobSeekerName: '张三',
    jobSeekerAvatar: 'https://picsum.photos/id/64/200/200',
    companyId: 'c1',
    status: 'interview',
    applyTime: '2026-06-10 15:20',
    resumeId: 'r1'
  },
  {
    id: 'a2',
    jobId: '2',
    jobTitle: 'Java后端开发工程师',
    jobSeekerId: 'u1',
    jobSeekerName: '张三',
    jobSeekerAvatar: 'https://picsum.photos/id/64/200/200',
    companyId: 'c2',
    status: 'viewed',
    applyTime: '2026-06-10 16:40',
    resumeId: 'r1'
  },
  {
    id: 'a3',
    jobId: '3',
    jobTitle: '产品经理（电商方向）',
    jobSeekerId: 'u1',
    jobSeekerName: '张三',
    jobSeekerAvatar: 'https://picsum.photos/id/64/200/200',
    companyId: 'c3',
    status: 'interview',
    applyTime: '2026-06-09 11:30',
    resumeId: 'r1'
  },
  {
    id: 'a4',
    jobId: '5',
    jobTitle: '数据分析师',
    jobSeekerId: 'u3',
    jobSeekerName: '王五',
    jobSeekerAvatar: 'https://picsum.photos/id/177/200/200',
    companyId: 'c5',
    status: 'rejected',
    applyTime: '2026-06-08 09:00',
    resumeId: 'r2'
  },
  {
    id: 'a5',
    jobId: '1',
    jobTitle: '高级前端工程师',
    jobSeekerId: 'u2',
    jobSeekerName: '刘工程师',
    jobSeekerAvatar: 'https://picsum.photos/id/1027/200/200',
    companyId: 'c1',
    status: 'passed',
    applyTime: '2026-06-07 10:00',
    resumeId: 'r3'
  },
  {
    id: 'a6',
    jobId: '9',
    jobTitle: '测试工程师',
    jobSeekerId: 'u5',
    jobSeekerName: '孙七',
    jobSeekerAvatar: 'https://picsum.photos/id/1025/200/200',
    companyId: 'c2',
    status: 'pending',
    applyTime: '2026-06-11 08:30',
    resumeId: 'r4'
  }
];

export const applicationStatusMap = {
  pending: { label: '待处理', color: '#F59E0B' },
  viewed: { label: '已查看', color: '#3B82F6' },
  interview: { label: '面试中', color: '#8B5CF6' },
  passed: { label: '已通过', color: '#10B981' },
  rejected: { label: '已拒绝', color: '#EF4444' }
};

export const interviewStatusMap = {
  scheduled: { label: '待面试', color: '#3B82F6' },
  rescheduled: { label: '已改期', color: '#F59E0B' },
  completed: { label: '已完成', color: '#10B981' },
  cancelled: { label: '已取消', color: '#94A3B8' },
  no_show: { label: '未出席', color: '#EF4444' }
};

export const interviewTypeMap = {
  onsite: { label: '现场面试', icon: '🏢' },
  online: { label: '视频面试', icon: '💻' },
  phone: { label: '电话面试', icon: '📞' }
};
