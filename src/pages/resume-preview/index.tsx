import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import { mockResume } from '@/data/resume';
import { formatSalary, formatWorkDuration } from '@/utils';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

const ResumePreviewPage: React.FC = () => {
  const resume = mockResume;
  const { currentUser } = useUser();
  const isCompany = currentUser.role === 'company';

  const handleDownload = () => {
    Taro.showToast({ title: '简历下载中...', icon: 'loading' });
    setTimeout(() => {
      Taro.showToast({ title: '下载成功', icon: 'success' });
    }, 1200);
  };

  const handleAction = () => {
    if (isCompany) {
      const options = ['邀请面试', '发送消息', '发送Offer', '标记不合适'];
      Taro.showActionSheet({
        itemList: options,
        success: (res) => {
          Taro.showToast({ title: options[res.tapIndex] + '成功', icon: 'success' });
        }
      });
    } else {
      Taro.showToast({ title: '简历分享成功', icon: 'success' });
    }
  };

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <View className={styles.profileWrap}>
          <Image className={styles.avatar} src={resume.avatar} mode="aspectFill" />
          <View className={styles.profileInfo}>
            <Text className={styles.name}>{resume.name}</Text>
            <View className={styles.basicInfo}>
              <Text>👤 {resume.gender}</Text>
              <Text>🎂 {resume.age}岁</Text>
              <Text>💼 {resume.totalExperience}</Text>
            </View>
            <Text className={styles.phone}>📱 {resume.phone}</Text>
            <Text className={styles.phone} style={{ marginTop: 8, display: 'block' }}>
              📧 {resume.email}
            </Text>
          </View>
        </View>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{resume.views}</Text>
            <Text className={styles.statLabel}>浏览次数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{resume.deliverCount}</Text>
            <Text className={styles.statLabel}>投递次数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{resume.interviewCount}</Text>
            <Text className={styles.statLabel}>面试邀请</Text>
          </View>
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>求职意向</View>
        <View className={styles.expectRow}>
          <Text className={styles.expectLabel}>期望职位</Text>
          <Text className={styles.expectValue}>{resume.expectPosition}</Text>
        </View>
        <View className={styles.expectRow}>
          <Text className={styles.expectLabel}>期望薪资</Text>
          <Text className={classnames(styles.expectValue, styles.salaryExpect)}>
            {formatSalary(resume.salaryMin, resume.salaryMax, resume.salaryType)}
          </Text>
        </View>
        <View className={styles.expectRow}>
          <Text className={styles.expectLabel}>期望城市</Text>
          <Text className={styles.expectValue}>{resume.expectCity.join('、')}</Text>
        </View>
        <View className={styles.expectRow}>
          <Text className={styles.expectLabel}>工作状态</Text>
          <Text className={styles.expectValue} style={{ color: '#10B981' }}>
            {resume.jobStatus}
          </Text>
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>工作经历</View>
        {resume.workExperience.map((work, index) => (
          <View key={index} className={styles.experienceItem}>
            <View className={styles.expHeader}>
              <Text className={styles.expTitle}>{work.position}</Text>
              <Text className={styles.expTime}>
                {formatWorkDuration(work.startDate, work.endDate)}
              </Text>
            </View>
            <Text className={styles.expSubtitle}>
              🏢 {work.company} · {work.industry}
            </Text>
            <Text className={styles.expDesc}>{work.description}</Text>
          </View>
        ))}
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>教育经历</View>
        {resume.educationExperience.map((edu, index) => (
          <View key={index} className={styles.experienceItem}>
            <View className={styles.expHeader}>
              <Text className={styles.expTitle}>🎓 {edu.school}</Text>
              <Text className={styles.expTime}>
                {formatWorkDuration(edu.startDate, edu.endDate)}
              </Text>
            </View>
            <Text className={styles.expSubtitle}>
              {edu.major} · {edu.degree}
            </Text>
          </View>
        ))}
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>专业技能</View>
        <View className={styles.tagsList}>
          {resume.skills.map((skill, index) => (
            <Tag
              key={index}
              text={skill.name}
              type={skill.proficiency >= 85 ? 'success' : skill.proficiency >= 60 ? 'primary' : 'default'}
              size="md"
            />
          ))}
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>简历附件</View>
        {resume.attachments.map((att, index) => (
          <View
            key={index}
            className={styles.attachRow}
            onClick={handleDownload}
          >
            <View className={styles.attachIcon}>
              <Text>📄</Text>
            </View>
            <View className={styles.attachInfo}>
              <Text className={styles.attachName}>{att.name}</Text>
              <Text className={styles.attachSize}>{att.size}</Text>
            </View>
            <Text className={styles.attachDownload}>下载</Text>
          </View>
        ))}
      </View>

      <View className={styles.bottomBar}>
        <View
          className={classnames(styles.btn, styles.btnOutline)}
          onClick={() => Taro.navigateBack()}
        >
          <Text>返回</Text>
        </View>
        <View className={classnames(styles.btn, styles.btnPrimary)} onClick={handleAction}>
          <Text>{isCompany ? '📨 邀请面试' : '📤 分享简历'}</Text>
        </View>
      </View>
    </View>
  );
};

export default ResumePreviewPage;
