import React, { useState, useEffect } from 'react';
import { View, Text, Image, Textarea } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { mockInterviews, interviewStatusMap, interviewTypeMap } from '@/data/interviews';
import { formatSalary, formatInterviewDateTime, getWeekday } from '@/utils';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

const InterviewDetailPage: React.FC = () => {
  const router = useRouter();
  const interviewId = router.params.id || 'iv1';
  const { currentUser } = useUser();
  const isCompany = currentUser.role === 'company';

  const interview = mockInterviews.find(i => i.id === interviewId) || mockInterviews[0];
  const statusInfo = interviewStatusMap[interview.status];
  const typeInfo = interviewTypeMap[interview.type];

  const [countdown, setCountdown] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [resultNote, setResultNote] = useState('');

  useEffect(() => {
    if (interview.status !== 'pending' && interview.status !== 'confirmed') return;

    const targetTime = new Date(interview.date + 'T' + interview.time + ':00').getTime();

    const update = () => {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        setCountdown({ d: 0, h: 0, m: 0, s: 0 });
        return;
      }
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000)
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [interview]);

  const pad = (n: number) => n.toString().padStart(2, '0');

  const showTimeOptions = () => {
    const times = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i + 1);
      times.push(`${d.getMonth() + 1}月${d.getDate()}日 ${getWeekday(d)} 10:00`);
    }
    Taro.showActionSheet({
      itemList: times,
      success: (res) => {
        Taro.showToast({ title: '改期已申请', icon: 'success' });
      }
    });
  };

  const cancelInterview = () => {
    Taro.showModal({
      title: '取消面试',
      content: '确定要取消这次面试吗？对方会收到通知',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '面试已取消', icon: 'success' });
        }
      }
    });
  };

  const setReminder = () => {
    Taro.showActionSheet({
      itemList: ['面试前30分钟提醒', '面试前1小时提醒', '面试前1天提醒'],
      success: (res) => {
        Taro.showToast({ title: '提醒已设置', icon: 'success' });
      }
    });
  };

  const markResult = (result: 'pass' | 'fail') => {
    if (result === 'pass') {
      Taro.showModal({
        title: '记录面试结果',
        content: '确定候选人通过本轮面试吗？',
        success: (res) => {
          if (res.confirm) {
            Taro.showToast({ title: '已标记通过 🎉', icon: 'success' });
          }
        }
      });
    } else {
      Taro.showModal({
        title: '记录面试结果',
        content: '确定候选人不通过吗？',
        success: (res) => {
          if (res.confirm) {
            Taro.showToast({ title: '已记录结果', icon: 'success' });
          }
        }
      });
    }
  };

  const canShowCountdown = interview.status === 'pending' || interview.status === 'confirmed';
  const canModify = interview.status === 'pending' || interview.status === 'confirmed';

  return (
    <View className={styles.page}>
      <View className={classnames(styles.statusCard, styles[interview.status])}>
        <View className={styles.statusTop}>
          <View className={styles.statusIcon}>
            <Text>{statusInfo?.emoji || '📅'}</Text>
          </View>
          <View className={styles.statusInfo}>
            <Text className={styles.statusLabel}>{statusInfo?.label || '面试状态'}</Text>
            <Text className={styles.statusDesc}>
              {formatInterviewDateTime(interview.date, interview.time)} · {typeInfo?.label}
            </Text>
          </View>
        </View>

        {canShowCountdown && (
          <View className={styles.countdown}>
            <View className={styles.countdownItem}>
              <Text className={styles.countdownValue}>{pad(countdown.d)}</Text>
              <Text className={styles.countdownLabel}>天</Text>
            </View>
            <View className={styles.countdownItem}>
              <Text className={styles.countdownValue}>{pad(countdown.h)}</Text>
              <Text className={styles.countdownLabel}>时</Text>
            </View>
            <View className={styles.countdownItem}>
              <Text className={styles.countdownValue}>{pad(countdown.m)}</Text>
              <Text className={styles.countdownLabel}>分</Text>
            </View>
            <View className={styles.countdownItem}>
              <Text className={styles.countdownValue}>{pad(countdown.s)}</Text>
              <Text className={styles.countdownLabel}>秒</Text>
            </View>
          </View>
        )}
      </View>

      <View
        className={styles.sectionCard}
        onClick={() => Taro.navigateTo({ url: `/pages/job-detail?id=${interview.jobId}` })}
      >
        <View className={styles.sectionTitle}>面试职位</View>
        <View className={styles.jobBrief}>
          <Image className={styles.companyLogo} src={interview.companyLogo} mode="aspectFill" />
          <View className={styles.jobInfo}>
            <Text className={styles.jobTitle}>{interview.jobTitle}</Text>
            <Text className={styles.companyName}>{interview.companyName}</Text>
          </View>
          <Text className={classnames(styles.infoValue, styles.salaryHighlight)}>
            {formatSalary(interview.salaryMin, interview.salaryMax, interview.salaryType)}
          </Text>
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>面试信息</View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>候选人</Text>
          <Text
            className={classnames(styles.infoValue, styles.highlight)}
            onClick={() => isCompany && Taro.navigateTo({ url: `/pages/resume-preview?id=${interview.candidateId}` })}
          >
            {interview.candidateName} {isCompany && '📄'}
          </Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>面试轮次</Text>
          <Text className={styles.infoValue}>第 {interview.round} 轮 · {typeInfo?.label}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>面试时间</Text>
          <Text className={classnames(styles.infoValue, styles.highlight)}>
            {interview.date} {getWeekday(new Date(interview.date))} {interview.time}
          </Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>面试方式</Text>
          <Text className={styles.infoValue}>
            {typeInfo?.label} · {interview.isOnline ? '线上视频' : '线下面试'}
          </Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>面试官</Text>
          <Text className={styles.infoValue}>{interview.interviewer}</Text>
        </View>
        {interview.address && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>面试地址</Text>
            <Text className={styles.infoValue}>{interview.address}</Text>
          </View>
        )}
        {interview.meetingLink && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>会议链接</Text>
            <Text className={classnames(styles.infoValue, styles.highlight)}>{interview.meetingLink}</Text>
          </View>
        )}
        {interview.notes && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>备注说明</Text>
            <Text className={styles.infoValue}>{interview.notes}</Text>
          </View>
        )}
      </View>

      {interview.status === 'completed' && (
        <View className={styles.sectionCard}>
          <View className={styles.sectionTitle}>面试结果</View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>最终结果</Text>
            <Text
              className={classnames(styles.infoValue, {
                [styles.highlight]: interview.result === 'pass',
              })}
              style={{ color: interview.result === 'fail' ? '#EF4444' : undefined }}
            >
              {interview.result === 'pass' ? '✅ 面试通过' : '❌ 未通过'}
            </Text>
          </View>
          {interview.resultNote && (
            <View className={styles.infoRow}>
              <Text className={styles.infoLabel}>结果备注</Text>
              <Text className={styles.infoValue}>{interview.resultNote}</Text>
            </View>
          )}
        </View>
      )}

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>进度追踪</View>
        <View className={styles.timeline}>
          {interview.timeline.map((item, index) => (
            <View
              key={index}
              className={classnames(
                styles.timelineItem,
                item.status === 'completed' && styles.completed,
                item.status === 'fail' && styles.fail
              )}
            >
              <Text className={styles.timelineTitle}>{item.title}</Text>
              <Text className={styles.timelineTime}>{item.time}</Text>
              <Text className={styles.timelineDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {isCompany && canModify && (
        <View className={styles.sectionCard}>
          <View className={styles.sectionTitle}>面试官评价</View>
          <Textarea
            className={styles.textarea}
            placeholder="请输入面试评价和反馈，有助于后续评估..."
            value={resultNote}
            onInput={(e) => setResultNote(e.detail.value)}
            maxlength={500}
          />
          <View style={{ display: 'flex', gap: 16 }}>
            <View
              className={classnames(styles.btn, styles.btnDanger)}
              style={{ height: 72 }}
              onClick={() => markResult('fail')}
            >
              <Text>未通过</Text>
            </View>
            <View
              className={classnames(styles.btn, styles.btnSuccess)}
              style={{ height: 72 }}
              onClick={() => markResult('pass')}
            >
              <Text>✅ 通过</Text>
            </View>
          </View>
        </View>
      )}

      <View className={styles.bottomBar}>
        {canModify ? (
          <>
            <View className={classnames(styles.btn, styles.btnDanger)} onClick={cancelInterview}>
              <Text>取消面试</Text>
            </View>
            <View className={classnames(styles.btn, styles.btnOutline)} onClick={showTimeOptions}>
              <Text>申请改期</Text>
            </View>
            <View className={classnames(styles.btn, styles.btnPrimary)} onClick={setReminder}>
              <Text>🔔 设置提醒</Text>
            </View>
          </>
        ) : interview.status === 'completed' ? (
          <>
            <View
              className={classnames(styles.btn, styles.btnOutline)}
              onClick={() => Taro.navigateTo({ url: `/pages/chat?id=${interview.companyId}` })}
            >
              <Text>💬 联系对方</Text>
            </View>
            <View
              className={classnames(styles.btn, styles.btnPrimary)}
              onClick={() => Taro.showToast({ title: '评价已提交', icon: 'success' })}
            >
              <Text>⭐ 评价面试</Text>
            </View>
          </>
        ) : (
          <View
            className={classnames(styles.btn, styles.btnPrimary)}
            onClick={() => Taro.navigateTo({ url: `/pages/chat?id=${interview.companyId}` })}
          >
            <Text>💬 联系对方</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default InterviewDetailPage;
