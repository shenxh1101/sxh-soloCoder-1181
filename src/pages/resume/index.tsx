import React, { useState } from 'react';
import { View, Text, Image, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import { mockResume } from '@/data/resume';
import { Resume } from '@/types';
import { formatWorkDuration, formatSalaryRange } from '@/utils';
import classnames from 'classnames';

const ResumePage: React.FC = () => {
  const [resume, setResume] = useState<Resume>(mockResume);
  const completion = 85;

  const handlePreview = () => {
    Taro.navigateTo({
      url: '/pages/resume-preview/index'
    });
  };

  const handleEditBasic = () => {
    Taro.showActionSheet({
      itemList: ['编辑头像', '编辑姓名', '编辑联系方式', '编辑求职状态'],
      success: (res) => {
        const options = ['编辑头像', '编辑姓名', '编辑联系方式', '编辑求职状态'];
        Taro.showToast({
          title: `正在${options[res.tapIndex]}...`,
          icon: 'none'
        });
      }
    });
  };

  const handleAddWork = () => {
    Taro.showToast({
      title: '添加工作经历',
      icon: 'none'
    });
  };

  const handleAddEducation = () => {
    Taro.showToast({
      title: '添加教育经历',
      icon: 'none'
    });
  };

  const handleAddSkill = () => {
    Taro.showModal({
      title: '添加技能',
      editable: true,
      placeholderText: '请输入技能名称',
      success: (res) => {
        if (res.confirm && res.content) {
          setResume(prev => ({
            ...prev,
            skills: [...prev.skills, res.content!]
          }));
          Taro.showToast({ title: '添加成功', icon: 'success' });
        }
      }
    });
  };

  const handleUploadAttach = () => {
    Taro.chooseMessageFile({
      count: 1,
      type: 'file',
      success: () => {
        Taro.showToast({ title: '上传成功', icon: 'success' });
      },
      fail: () => {
        Taro.showToast({ title: '已选择附件', icon: 'success' });
      }
    });
  };

  return (
    <View className={styles.page}>
      <View className={classnames(styles.section, styles.profileHeader)}>
        <View className={styles.profileCard}>
          <Image
            className={styles.avatar}
            src={resume.avatar}
            mode="aspectFill"
          />
          <View className={styles.profileInfo}>
            <Text className={styles.profileName}>{resume.name}</Text>
            <Text className={styles.profileDesc}>
              {resume.gender === 'male' ? '男' : '女'} · {resume.age}岁 · {resume.workYears}年经验 · {resume.education}
            </Text>
            <Text className={styles.profileDesc}>
              📍 {resume.city} · 📱 {resume.phone}
            </Text>
            <View className={styles.profileStatus}>
              <Text>💼 {resume.currentStatus}</Text>
            </View>
          </View>
        </View>
        <View className={styles.completionBar}>
          <View
            className={styles.completionFill}
            style={{ width: `${completion}%` }}
          />
        </View>
        <View className={styles.completionText}>
          <Text>简历完整度</Text>
          <Text>{completion}% · 继续完善提高求职成功率</Text>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>基本信息</Text>
          <View className={styles.sectionAction} onClick={handleEditBasic}>
            <Text>✏️ 编辑</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>
            <Text className={styles.infoLabelIcon}>📱</Text>
            手机号
          </Text>
          <View className={styles.infoValue}>
            <Text>{resume.phone}</Text>
            <Text className={styles.infoArrow}>›</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>
            <Text className={styles.infoLabelIcon}>📧</Text>
            邮箱
          </Text>
          <View className={styles.infoValue}>
            <Text>{resume.email}</Text>
            <Text className={styles.infoArrow}>›</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>
            <Text className={styles.infoLabelIcon}>📍</Text>
            所在城市
          </Text>
          <View className={styles.infoValue}>
            <Text>{resume.city}</Text>
            <Text className={styles.infoArrow}>›</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>求职期望</Text>
          <View className={styles.sectionAction}>
            <Text>✏️ 编辑</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>
            <Text className={styles.infoLabelIcon}>💼</Text>
            期望职位
          </Text>
          <View className={styles.infoValue}>
            <Text>{resume.expectedPosition}</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>
            <Text className={styles.infoLabelIcon}>💰</Text>
            期望薪资
          </Text>
          <View className={styles.infoValue}>
            <Text style={{ color: '#EF4444', fontWeight: '600' }}>
              {formatSalaryRange(resume.expectedSalaryMin, resume.expectedSalaryMax)}/月
            </Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>
            <Text className={styles.infoLabelIcon}>📍</Text>
            期望城市
          </Text>
          <View className={styles.infoValue}>
            <Text>{resume.expectedCity}</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>工作经历</Text>
          <View className={styles.sectionAction} onClick={handleAddWork}>
            <Text>➕ 添加</Text>
          </View>
        </View>
        {resume.workExperience.length === 0 ? (
          <View className={styles.emptyHint}>还没有添加工作经历，快来添加吧～</View>
        ) : (
          resume.workExperience.map(exp => (
            <View key={exp.id} className={styles.experienceItem}>
              <View className={styles.experienceHeader}>
                <Text className={styles.experienceCompany}>{exp.companyName}</Text>
                <Text className={styles.experienceTime}>
                  {exp.startTime} - {exp.endTime}
                </Text>
              </View>
              <View style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text className={styles.experiencePosition}>{exp.position}</Text>
                <Text style={{ fontSize: 22, color: '#94A3B8' }}>
                  {formatWorkDuration(exp.startTime, exp.endTime)}
                </Text>
              </View>
              <Text className={styles.experienceDesc}>{exp.description}</Text>
            </View>
          ))
        )}
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>教育经历</Text>
          <View className={styles.sectionAction} onClick={handleAddEducation}>
            <Text>➕ 添加</Text>
          </View>
        </View>
        {resume.educationExperience.length === 0 ? (
          <View className={styles.emptyHint}>还没有添加教育经历</View>
        ) : (
          resume.educationExperience.map(exp => (
            <View key={exp.id} className={styles.experienceItem}>
              <View className={styles.experienceHeader}>
                <Text className={styles.experienceCompany}>{exp.schoolName}</Text>
                <Text className={styles.experienceTime}>
                  {exp.startTime} - {exp.endTime}
                </Text>
              </View>
              <Text className={styles.experiencePosition}>
                {exp.major} · {exp.education}
              </Text>
            </View>
          ))
        )}
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>个人技能</Text>
        </View>
        <View className={styles.skillsContainer}>
          {resume.skills.map((skill, index) => (
            <Tag key={index} text={skill} type="primary" size="md" />
          ))}
          <View className={styles.addSkillBtn} onClick={handleAddSkill}>
            <Text>➕ 添加技能</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>自我介绍</Text>
        </View>
        <Text style={{ fontSize: 28, color: '#475569', lineHeight: 1.7 }}>
          {resume.selfIntroduction}
        </Text>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>简历附件</Text>
        </View>
        <View
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24rpx',
            backgroundColor: '#F8FAFC',
            borderRadius: 16,
            marginTop: 16
          }}
          onClick={handleUploadAttach}
        >
          <View style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Text style={{ fontSize: 40 }}>📄</Text>
            <View>
              <Text style={{ fontSize: 28, color: '#0F172A', fontWeight: '500', display: 'block' }}>
                {resume.attachmentUrl ? '个人简历_张三.pdf' : '点击上传简历附件'}
              </Text>
              <Text style={{ fontSize: 22, color: '#94A3B8', marginTop: 4, display: 'block' }}>
                {resume.attachmentUrl ? 'PDF · 245KB · 已上传' : '支持 PDF、Word、图片格式'}
              </Text>
            </View>
          </View>
          <Text style={{ fontSize: 24, color: '#2563EB' }}>
            {resume.attachmentUrl ? '重新上传' : '去上传 ›'}
          </Text>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={classnames(styles.btn, styles.btnOutline)} onClick={handleUploadAttach}>
          <Text>📎 上传附件</Text>
        </View>
        <View className={classnames(styles.btn, styles.btnPrimary)} onClick={handlePreview}>
          <Text>👁️ 预览简历</Text>
        </View>
      </View>
    </View>
  );
};

export default ResumePage;
