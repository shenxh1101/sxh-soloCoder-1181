import { Resume } from '@/types';

export const mockResume: Resume = {
  id: 'r1',
  userId: 'u1',
  name: '张三',
  avatar: 'https://picsum.photos/id/64/200/200',
  gender: 'male',
  age: 28,
  phone: '138****8888',
  email: 'zhangsan@example.com',
  city: '杭州市',
  workYears: 5,
  education: '本科',
  currentStatus: '在职，考虑机会',
  workExperience: [
    {
      id: 'we1',
      companyName: '某某科技有限公司',
      position: '高级前端工程师',
      startTime: '2023-03',
      endTime: '至今',
      description: '1. 负责公司核心产品前端架构设计与开发\n2. 主导前端工程化建设，搭建组件库开发\n3. 带领3人小组完成多个重要项目\n4. 性能优化，页面加载速度提升40%'
    },
    {
      id: 'we2',
      companyName: '某某互联网公司',
      position: '前端开发工程师',
      startTime: '2021-06',
      endTime: '2023-02',
      description: '1. 参与电商平台H5和小程序开发\n2. 负责营销活动页面开发\n3. 与后端、产品、设计协作完成需求落地'
    }
  ],
  educationExperience: [
    {
      id: 'ee1',
      schoolName: '浙江大学',
      major: '计算机科学与技术',
      education: '本科',
      startTime: '2016-09',
      endTime: '2020-06'
    }
  ],
  skills: ['React', 'TypeScript', 'Vue', 'Taro', '小程序', 'Node.js', 'Webpack', 'Git', 'CSS'],
  expectedSalaryMin: 20,
  expectedSalaryMax: 30,
  expectedCity: '杭州市',
  expectedPosition: '高级前端工程师/技术主管',
  selfIntroduction: '5年前端开发经验，精通React生态，熟悉小程序开发，有大型项目经验，良好的沟通能力和团队协作精神。',
  updateTime: '2026-06-10'
};
