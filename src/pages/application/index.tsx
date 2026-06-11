import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import Empty from '@/components/Empty';
import { mockApplications, applicationStatusMap } from '@/data/interviews';
import { formatSalary } from '@/utils';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待处理' },
  { key: 'interview', label: '面试中' },
  { key: 'offer', label: '已录用' },
  { key: 'reject', label: '不合适' }
];

const ApplicationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const { currentUser } = useUser();
  const isCompany = currentUser.role === 'company';

  const filtered = mockApplications.filter(
    app => activeTab === 'all' || app.status === activeTab
  );

  const markStatus = (id: string) => {
    const options = ['标记已查看', '邀请面试', '发送Offer', '标记不合适'];
    Taro.showActionSheet({
      itemList: options,
      success: (res) => {
        Taro.showToast({ title: options[res.tapIndex] + '成功', icon: 'success' });
      }
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.tabsWrap}>
        <View className={styles.tabs}>
          {tabs.map(tab => (
            <View
              key={tab.key}
              className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
              onClick={() => setActiveTab(tab.key)}
            >
              <Text>{tab.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.listWrap}>
        {filtered.length === 0 ? (
          <Empty text="暂无投递记录" emoji="📭" />
        ) : (
          filtered.map(app => {
            const statusInfo = applicationStatusMap[app.status] || applicationStatusMap.pending;
            return (
              <View
                key={app.id}
                className={styles.appCard}
                onClick={() => Taro.navigateTo({
                  url: isCompany
                    ? `/pages/resume-preview?id=${app.candidateId}`
                    : `/pages/job-detail?id=${app.jobId}`
                })}
              >
                <View className={classnames(styles.statusBadge, styles[app.status])} />
                <View className={styles.statusRow}>
                  <View className={styles.jobInfo}>
                    <Text className={styles.jobTitle}>
                      {isCompany ? app.jobTitle : (app.jobTitle || '未知职位')}
                    </Text>
                    <Text className={styles.companyName}>
                      {isCompany ? app.companyName : (app.companyName || '未知公司')}
                    </Text>
                  </View>
                  <View className={styles.statusTag}>
                    <Tag
                      text={statusInfo.label}
                      type={statusInfo.tagType as any}
                      size="sm"
                    />
                  </View>
                </View>
                <View className={styles.salaryRow}>
                  <Text className={styles.salary}>
                    {formatSalary(app.salaryMin, app.salaryMax, app.salaryType)}
                  </Text>
                </View>
                <View className={styles.metaRow}>
                  <Text style={{ fontSize: 24, color: '#64748B' }}>
                    📍 {app.city} · {app.district}
                  </Text>
                  <Text className={styles.appTime}>{app.applyTime}</Text>
                </View>
                <View className={styles.candidateRow}>
                  <Image
                    className={styles.avatar}
                    src={isCompany ? app.candidateAvatar : app.companyLogo}
                    mode="aspectFill"
                  />
                  <View className={styles.candidateInfo}>
                    <Text className={styles.candidateName}>
                      {isCompany ? app.candidateName : (app.companyName || 'HR')}
                    </Text>
                    <Text className={styles.candidateMeta}>
                      {isCompany
                        ? `${app.candidateExperience} · ${app.candidateEducation} · ${app.candidateSkill}`
                        : (app.companyIndustry || '查看公司信息')}
                    </Text>
                  </View>
                  {isCompany && (
                    <View
                      className={styles.actionBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        markStatus(app.id);
                      }}
                    >
                      <Text>标记状态</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
};

export default ApplicationPage;
