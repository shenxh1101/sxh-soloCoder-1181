import { Conversation, ChatMessage } from '@/types';
import { mockJobs } from './jobs';

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    participants: ['u1', 'c1'],
    lastMessage: '您好，我看了您的简历，非常符合我们的高级前端岗位要求，方便约个面试吗？',
    lastMessageTime: '2026-06-11 10:30',
    unreadCount: 2,
    targetUser: {
      id: 'c1',
      name: '张经理',
      avatar: 'https://picsum.photos/id/64/200/200',
      companyName: '阿里巴巴集团',
      position: '技术部HR'
    }
  },
  {
    id: 'conv2',
    participants: ['u1', 'c2'],
    lastMessage: '好的，感谢您的投递，我们会在3个工作日内给您回复',
    lastMessageTime: '2026-06-10 16:45',
    unreadCount: 0,
    targetUser: {
      id: 'c2',
      name: '李主管',
      avatar: 'https://picsum.photos/id/91/200/200',
      companyName: '网易公司',
      position: '研发经理'
    }
  },
  {
    id: 'conv3',
    participants: ['u1', 'c3'],
    lastMessage: '[职位卡片] 产品经理（电商方向）',
    lastMessageTime: '2026-06-09 14:20',
    unreadCount: 1,
    targetUser: {
      id: 'c3',
      name: '王总监',
      avatar: 'https://picsum.photos/id/177/200/200',
      companyName: '字节跳动',
      position: '产品总监'
    }
  },
  {
    id: 'conv4',
    participants: ['u1', 'c5'],
    lastMessage: '请问您期望的薪资范围是多少呢？',
    lastMessageTime: '2026-06-08 09:15',
    unreadCount: 0,
    targetUser: {
      id: 'c5',
      name: '陈女士',
      avatar: 'https://picsum.photos/id/338/200/200',
      companyName: '蚂蚁集团',
      position: '数据部HRBP'
    }
  },
  {
    id: 'conv5',
    participants: ['u2', 'c1'],
    lastMessage: '候选人您好，恭喜您通过初筛，请准备后续的技术面试',
    lastMessageTime: '2026-06-07 11:30',
    unreadCount: 0,
    targetUser: {
      id: 'u2',
      name: '刘工程师',
      avatar: 'https://picsum.photos/id/1027/200/200',
      position: '高级前端工程师'
    }
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'm1',
    conversationId: 'conv1',
    senderId: 'u1',
    type: 'text',
    content: '您好，我对贵公司的高级前端岗位很感兴趣，已投递简历，请查收',
    sendTime: '2026-06-10 15:20',
    isRead: true
  },
  {
    id: 'm2',
    conversationId: 'conv1',
    senderId: 'c1',
    type: 'text',
    content: '收到！我先看一下您的简历，请稍候',
    sendTime: '2026-06-10 15:25',
    isRead: true
  },
  {
    id: 'm3',
    conversationId: 'conv1',
    senderId: 'c1',
    type: 'job_card',
    content: '给您推荐这个岗位',
    job: mockJobs[0],
    sendTime: '2026-06-10 15:30',
    isRead: true
  },
  {
    id: 'm4',
    conversationId: 'conv1',
    senderId: 'c1',
    type: 'text',
    content: '您好，我看了您的简历，非常符合我们的高级前端岗位要求，方便约个面试吗？',
    sendTime: '2026-06-11 10:30',
    isRead: false
  },
  {
    id: 'm5',
    conversationId: 'conv1',
    senderId: 'c1',
    type: 'text',
    content: '我们这边面试流程是：技术面→HR面→终面，一般2-3天可以完成',
    sendTime: '2026-06-11 10:31',
    isRead: false
  },
  {
    id: 'm6',
    conversationId: 'conv2',
    senderId: 'u1',
    type: 'text',
    content: '您好，请问Java后端岗位还在招聘吗？',
    sendTime: '2026-06-10 16:30',
    isRead: true
  },
  {
    id: 'm7',
    conversationId: 'conv2',
    senderId: 'c2',
    type: 'text',
    content: '还在招聘中的，您可以直接投递简历',
    sendTime: '2026-06-10 16:35',
    isRead: true
  },
  {
    id: 'm8',
    conversationId: 'conv2',
    senderId: 'u1',
    type: 'text',
    content: '好的，已投递，麻烦查收',
    sendTime: '2026-06-10 16:40',
    isRead: true
  },
  {
    id: 'm9',
    conversationId: 'conv2',
    senderId: 'c2',
    type: 'text',
    content: '好的，感谢您的投递，我们会在3个工作日内给您回复',
    sendTime: '2026-06-10 16:45',
    isRead: true
  },
  {
    id: 'm10',
    conversationId: 'conv3',
    senderId: 'c3',
    type: 'text',
    content: '您好，看到您对电商产品经理岗位感兴趣',
    sendTime: '2026-06-09 14:00',
    isRead: true
  },
  {
    id: 'm11',
    conversationId: 'conv3',
    senderId: 'c3',
    type: 'job_card',
    content: '这是我们最新的岗位',
    job: mockJobs[2],
    sendTime: '2026-06-09 14:20',
    isRead: false
  }
];
