import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Image, Input, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { mockConversations, mockChatMessages } from '@/data/messages';
import { mockJobs } from '@/data/jobs';
import { ChatMessage, Job } from '@/types';
import { formatTime, formatSalary } from '@/utils';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

const ChatPage: React.FC = () => {
  const router = useRouter();
  const conversationId = router.params.id || 'conv1';
  const { currentUser } = useUser();
  const scrollRef = useRef<any>(null);

  const conversation = mockConversations.find(c => c.id === conversationId) || mockConversations[0];

  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [inputValue, setInputValue] = useState('');
  const showJob = mockJobs[0];

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: conversation.name });
  }, [conversation]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      receiverId: conversation.id,
      content: inputValue,
      type: 'text',
      timestamp: new Date().toISOString(),
      isRead: false
    };
    setMessages([...messages, newMsg]);
    setInputValue('');

    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: 'msg_reply_' + Date.now(),
        senderId: conversation.id,
        receiverId: currentUser.id,
        content: '好的，我已收到您的消息，稍后给您回复~',
        type: 'text',
        timestamp: new Date().toISOString(),
        isRead: false
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1500);
  };

  const sendJobCard = () => {
    const jobCardMsg: ChatMessage = {
      id: 'msg_job_' + Date.now(),
      senderId: currentUser.id,
      receiverId: conversation.id,
      content: JSON.stringify(showJob),
      type: 'job_card',
      jobId: showJob.id,
      timestamp: new Date().toISOString(),
      isRead: false
    };
    setMessages([...messages, jobCardMsg]);
  };

  const renderMessage = (msg: ChatMessage, index: number) => {
    const isSelf = msg.senderId === currentUser.id;
    const time = formatTime(msg.timestamp);

    const showTime = index === 0 ||
      new Date(msg.timestamp).getTime() - new Date(messages[index - 1]?.timestamp || 0).getTime() > 5 * 60 * 1000;

    if (msg.type === 'job_card') {
      let job: Job = showJob;
      try {
        if (msg.jobId) {
          const found = mockJobs.find(j => j.id === msg.jobId);
          if (found) job = found;
        }
      } catch (_) {}

      return (
        <React.Fragment key={msg.id}>
          {showTime && <View className={styles.timeText}><Text>{time}</Text></View>}
          <View className={classnames(styles.messageRow, isSelf && styles.self)}>
            <Image
              className={styles.avatar}
              src={isSelf ? currentUser.avatar : conversation.avatar}
              mode="aspectFill"
            />
            <View className={styles.messageContent} style={{ margin: isSelf ? '0 16rpx 0 0' : '0 0 0 16rpx' }}>
              <View
                className={styles.jobCard}
                onClick={() => Taro.navigateTo({ url: `/pages/job-detail?id=${job.id}` })}
              >
                <View className={styles.jobCardHeader}>
                  <Image className={styles.jobCardLogo} src={job.companyLogo} mode="aspectFill" />
                  <View className={styles.jobCardInfo}>
                    <Text className={styles.jobCardTitle}>{job.title}</Text>
                    <Text className={styles.jobCardCompany}>{job.companyName}</Text>
                  </View>
                </View>
                <Text className={styles.jobCardSalary}>
                  {formatSalary(job.salaryMin, job.salaryMax, job.salaryType)}
                </Text>
                <View className={styles.jobCardMeta}>
                  <Text>📍 {job.city} · {job.district}</Text>
                  <Text>💼 {job.experience}</Text>
                </View>
                <View className={styles.jobCardAction}>
                  <Text>查看职位详情 →</Text>
                </View>
              </View>
            </View>
          </View>
        </React.Fragment>
      );
    }

    return (
      <React.Fragment key={msg.id}>
        {showTime && <View className={styles.timeText}><Text>{time}</Text></View>}
        <View className={classnames(styles.messageRow, isSelf && styles.self)}>
          <Image
            className={styles.avatar}
            src={isSelf ? currentUser.avatar : conversation.avatar}
            mode="aspectFill"
          />
          <View className={styles.messageContent}>
            <View className={styles.messageBubble}>
              <Text className={styles.messageText}>{msg.content}</Text>
            </View>
          </View>
        </View>
      </React.Fragment>
    );
  };

  const showMore = () => {
    const options = currentUser.role === 'company'
      ? ['发送职位卡片', '邀请面试', '发送简历模板']
      : ['发送职位卡片', '投递简历', '举报用户'];
    Taro.showActionSheet({
      itemList: options,
      success: (res) => {
        if (res.tapIndex === 0) sendJobCard();
        else Taro.showToast({ title: options[res.tapIndex], icon: 'none' });
      }
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.headerActions}>
        <View
          className={styles.headerBtn}
          onClick={() => Taro.navigateTo({ url: `/pages/job-detail?id=${mockJobs[0].id}` })}
        >
          <Text>🏢</Text>
        </View>
        <View className={styles.headerBtn} onClick={() => Taro.showToast({ title: '更多设置', icon: 'none' })}>
          <Text>⋯</Text>
        </View>
      </View>

      <ScrollView
        className={styles.chatList}
        scrollY
        scrollWithAnimation
        scrollIntoView={'msg_' + (messages[messages.length - 1]?.id || '')}
      >
        {messages.map((msg, index) => renderMessage(msg, index))}
      </ScrollView>

      <View className={styles.inputBar}>
        <View className={styles.iconBtn} onClick={showMore}>
          <Text>➕</Text>
        </View>
        <View className={styles.iconBtn} onClick={() => Taro.showToast({ title: '表情面板', icon: 'none' })}>
          <Text>😊</Text>
        </View>
        <View className={styles.inputWrap}>
          <Input
            className={styles.input}
            placeholder="输入消息..."
            value={inputValue}
            onInput={(e) => setInputValue(e.detail.value)}
            onConfirm={handleSend}
            confirmType="send"
          />
        </View>
        <View
          className={styles.sendBtn}
          onClick={handleSend}
        >
          <Text>发送</Text>
        </View>
      </View>
    </View>
  );
};

export default ChatPage;
