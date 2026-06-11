export default defineAppConfig({
  pages: [
    'pages/job/index',
    'pages/resume/index',
    'pages/message/index',
    'pages/interview/index',
    'pages/mine/index',
    'pages/job-detail/index',
    'pages/job-publish/index',
    'pages/application/index',
    'pages/resume-preview/index',
    'pages/chat/index',
    'pages/interview-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTitleText: '本地招聘',
    navigationBarTextStyle: 'black',
    backgroundColor: '#F8FAFC'
  },
  tabBar: {
    color: '#94A3B8',
    selectedColor: '#2563EB',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/job/index',
        text: '职位'
      },
      {
        pagePath: 'pages/resume/index',
        text: '简历'
      },
      {
        pagePath: 'pages/message/index',
        text: '消息'
      },
      {
        pagePath: 'pages/interview/index',
        text: '面试'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
