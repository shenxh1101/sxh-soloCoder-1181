import React, { useState, useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Empty from '@/components/Empty';
import Tag from '@/components/Tag';
import { mockInterviews } from '@/data/interviews';
import { Interview } from '@/types';
import { formatInterviewDateTime, getWeekday } from '@/utils';
import { interviewStatusMap, interviewTypeMap } from '@/data/interviews';
import classnames from 'classnames';

type TabType = 'all' | 'scheduled' | 'completed' | 'cancelled';

const InterviewPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [interviews, setInterviews] = useState<Interview[]>(mockInterviews);

  const stats = useMemo(() => {
    return {
      total: interviews.length,
      scheduled: interviews.filter(i => i.status === 'scheduled' || i.status === 'rescheduled').length,
      completed: interviews.filter(i => i.status === 'completed').length,
      passed: interviews.filter(i => i.result === 'passed').length
    };
  }, [interviews]);

  const filteredInterviews = useMemo(() => {
    switch (activeTab) {
      case 'scheduled':
        return interviews.filter(i => i.status === 'scheduled' || i.status === 'rescheduled');
      case 'completed':
        return interviews.filter(i => i.status === 'completed');
      case 'cancelled':
        return interviews.filter(i => i.status === 'cancelled' || i.status === 'no_show');
      default:
        return interviews;
    }
  }, [interviews, activeTab]);

  const getStatusColor = (status: string) => {
    return interviewStatusMap[status as keyof typeof interviewStatusMap]?.color || '#94A3B8';
  };

  const getStatusLabel = (status: string) => {
    return interviewStatusMap[status as keyof typeof interviewStatusMap]?.label || '未知';
  };

  const handleInterviewClick = (interview: Interview) => {
    Taro.navigateTo({
      url: `/pages/interview-detail/index?id=${interview.id}`
    });
  };

  const handleReschedule = (interview: Interview, e: React.MouseEvent) => {
    e.stopPropagation();
    Taro.showActionSheet({
      itemList: ['改期到明天上午', '改期到明天下午', '改期到后天', '自定义时间'],
      success: (res) => {
        Taro.showToast({
          title: '改期申请已提交',
          icon: 'success'
        });
        setInterviews(prev =>
          prev.map(i =>
            i.id === interview.id ? { ...i, status: 'rescheduled' as const } : i
          )
        );
      }
    });
  };

  const handleCancel = (interview: Interview, e: React.MouseEvent) => {
    e.stopPropagation();
    Taro.showModal({
      title: '取消面试',
      content: '确定要取消这次面试吗？取消后无法恢复。',
      confirmColor: '#EF4444',
      success: (res) => {
        if (res.confirm) {
          setInterviews(prev =>
            prev.map(i =>
              i.id === interview.id ? { ...i, status: 'cancelled' as const } : i
            )
          );
          Taro.showToast({ title: '已取消', icon: 'success' });
        }
      }
    });
  };

  const handleToggleReminder = (interview: Interview, e: React.MouseEvent) => {
    e.stopPropagation();
    setInterviews(prev =>
      prev.map(i =>
        i.id === interview.id ? { ...i, reminder: !i.reminder } : i
      )
    );
    Taro.showToast({
      title: interview.reminder ? '已关闭提醒' : '已开启面试提醒',
      icon: 'none'
    });
  };

  const renderInterviewCard = (interview: Interview) => {
    const { date, time } = formatInterviewDateTime(interview.interviewTime);
    const weekday = getWeekday(date);
    const statusInfo = interviewStatusMap[interview.status as keyof typeof interviewStatusMap];
    const typeInfo = interviewTypeMap[interview.type];

    let cardClass = '';
    if (interview.status === 'completed' && interview.result === 'passed') {
      cardClass = styles.cardPassed;
    } else if (interview.status === 'completed' && interview.result === 'failed') {
      cardClass = styles.cardFailed;
    } else if (interview.status === 'cancelled' || interview.status === 'no_show') {
      cardClass = styles.cardCancelled;
    }

    return (
      <View
        key={interview.id}
        className={classnames(styles.interviewCard, cardClass)}
        onClick={() => handleInterviewClick(interview)}
      >
        <View className={styles.dateRow}>
          <View className={styles.dateInfo}>
            <Text className={styles.dateText}>
              {date} {weekday}
            </Text>
            <View className={styles.timeText}>
              <Text>🕐 {time}</Text>
              <Text style={{ marginLeft: 16, fontSize: 22 }}>
                {interview.duration}分钟 · 第{interview.round}轮
              </Text>
            </View>
          </View>
          <View
            className={styles.statusBadge}
            style={{ backgroundColor: `${statusInfo.color}15`, color: statusInfo.color }}
          >
            <Text>{statusInfo.label}</Text>
          </View>
        </View>

        <View className={styles.jobInfo}>
          <Text className={styles.jobTitle}>{interview.jobTitle}</Text>
          <Text className={styles.companyText}>{interview.companyName}</Text>
        </View>

        <View className={styles.metaRow}>
          <View className={styles.metaItem}>
            <Text className={styles.metaIcon}>{typeInfo.icon}</Text>
            <Text>{typeInfo.label}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text className={styles.metaIcon}>👤</Text>
            <Text>面试官：{interview.interviewer}</Text>
          </View>
        </View>

        {interview.type !== 'phone' && (
          <View className={styles.metaRow} style={{ marginTop: 0 }}>
            <View className={styles.metaItem} style={{ maxWidth: '100%' }}>
              <Text className={styles.metaIcon}>📍</Text>
              <Text style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {interview.location}
              </Text>
            </View>
          </View>
        )}

        {interview.status === 'completed' && (
          <View style={{ marginTop: 16 }}>
            {interview.result === 'passed' && (
              <View
                className={styles.resultTag}
                style={{ backgroundColor: '#ECFDF5', color: '#10B981' }}
              >
                <Text>✅ 面试通过</Text>
              </View>
            )}
            {interview.result === 'failed' && (
              <View
                className={styles.resultTag}
                style={{ backgroundColor: '#FEF2F2', color: '#EF4444' }}
              >
                <Text>❌ 面试未通过</Text>
              </View>
            )}
            {interview.notes && (
              <View className={styles.notesText}>
                <Text>面试官评价：{interview.notes}</Text>
              </View>
            )}
          </View>
        )}

        {(interview.status === 'scheduled' || interview.status === 'rescheduled') && (
          <View className={styles.actionRow}>
            <View
              className={classnames(styles.actionBtn, styles.btnOutline)}
              onClick={(e) => handleToggleReminder(interview, e)}
            >
              <Text>{interview.reminder ? '🔔 已提醒' : '🔕 开启提醒'}</Text>
            </View>
            <View
              className={classnames(styles.actionBtn, styles.btnWarning)}
              onClick={(e) => handleReschedule(interview, e)}
            >
              <Text>📅 申请改期</Text>
            </View>
            <View
              className={classnames(styles.actionBtn, styles.btnPrimary)}
              onClick={(e) => handleCancel(interview, e)}
            >
              <Text>取消</Text>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.pageTitle}>面试安排</Text>
        <View className={styles.statsRow}>
          <View className={styles.statCard}>
            <Text className={styles.statNumber}>{stats.total}</Text>
            <Text className={styles.statLabel}>总面试</Text>
          </View>
          <View className={styles.statCard}>
            <Text className={styles.statNumber}>{stats.scheduled}</Text>
            <Text className={styles.statLabel}>待面试</Text>
          </View>
          <View className={styles.statCard}>
            <Text className={styles.statNumber}>{stats.completed}</Text>
            <Text className={styles.statLabel}>已完成</Text>
          </View>
          <View className={styles.statCard}>
            <Text className={styles.statNumber} style={{ color: '#10B981' }}>{stats.passed}</Text>
            <Text className={styles.statLabel}>已通过</Text>
          </View>
        </View>
      </View>

      <View className={styles.tabsSection}>
        {(['all', 'scheduled', 'completed', 'cancelled'] as TabType[]).map(tab => (
          <View
            key={tab}
            className={classnames(
              styles.tabItem,
              activeTab === tab && styles.tabItemActive
            )}
            onClick={() => setActiveTab(tab)}
          >
            <Text>
              {tab === 'all' ? '全部' :
               tab === 'scheduled' ? '待面试' :
               tab === 'completed' ? '已完成' : '已取消'}
            </Text>
          </View>
        ))}
      </View>

      <View className={styles.listContainer}>
        {filteredInterviews.length === 0 ? (
          <Empty
            icon="📅"
            text={
              activeTab === 'scheduled' ? '暂无待面试的安排' :
              activeTab === 'completed' ? '暂无已完成的面试' :
              activeTab === 'cancelled' ? '暂无已取消的面试' :
              '暂无面试安排'
            }
          />
        ) : (
          filteredInterviews.map(interview => renderInterviewCard(interview))
        )}
      </View>
    </View>
  );
};

export default InterviewPage;
