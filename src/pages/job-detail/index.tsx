import React, { useState, useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import { mockJobs } from '@/data/jobs';
import { Job } from '@/types';
import { formatSalary } from '@/utils';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

const JobDetailPage: React.FC = () => {
  const router = useRouter();
  const jobId = router.params.id;
  const { toggleFavorite, favoriteJobs } = useUser();

  const job: Job | undefined = useMemo(() => {
    return mockJobs.find(j => j.id === jobId) || mockJobs[0];
  }, [jobId]);

  const isFavorited = favoriteJobs.includes(job?.id || '');
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    if (applied) {
      Taro.showToast({ title: '您已投递过该职位', icon: 'none' });
      return;
    }
    Taro.showModal({
      title: '确认投递',
      content: `确定要投递「${job?.title}」这个职位吗？`,
      success: (res) => {
        if (res.confirm) {
          setApplied(true);
          Taro.showToast({ title: '投递成功！', icon: 'success' });
        }
      }
    });
  };

  const handleContact = () => {
    Taro.showToast({ title: '正在打开聊天...', icon: 'none' });
    setTimeout(() => {
      Taro.navigateTo({ url: '/pages/chat?id=conv1' });
    }, 500);
  };

  const handleToggleFavorite = () => {
    if (job) {
      toggleFavorite(job.id);
      Taro.showToast({
        title: isFavorited ? '已取消收藏' : '已收藏',
        icon: 'none'
      });
    }
  };

  if (!job) {
    return (
      <View className={styles.page}>
        <View style={{ padding: 100, textAlign: 'center' }}>
          <Text style={{ color: '#94A3B8' }}>职位不存在或已下架</Text>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <View className={styles.headerTop}>
          <View style={{ flex: 1 }}>
            <Text className={styles.jobTitle}>{job.title}</Text>
            <Text className={styles.salary}>{formatSalary(job.salaryMin, job.salaryMax, job.salaryType)}</Text>
          </View>
          <View className={styles.favoriteBtn} onClick={handleToggleFavorite}>
            <Text className={styles.favoriteIcon}>
              {isFavorited ? '❤️' : '🤍'}
            </Text>
          </View>
        </View>
        <View className={styles.headerTags}>
          {job.isHot && <Tag text="🔥 热门职位" type="hot" />}
          {job.isUrgent && <Tag text="⚡ 急招" type="danger" />}
          <Tag text={`📅 ${job.publishTime}发布`} type="primary" />
        </View>
        <View className={styles.headerMeta}>
          <Text>📍 {job.city} · {job.district}</Text>
          <Text>💼 {job.experience}</Text>
          <Text>🎓 {job.education}</Text>
        </View>
      </View>

      <View className={styles.companyCard}>
        <Image className={styles.companyLogo} src={job.companyLogo} mode="aspectFill" />
        <View className={styles.companyInfo}>
          <Text className={styles.companyName}>{job.companyName}</Text>
          <Text className={styles.companyMeta}>
            {job.companyIndustry} · {job.companySize}
          </Text>
        </View>
        <Text style={{ color: '#2563EB', fontSize: 24 }}>查看公司 ›</Text>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>职位描述</View>
        <Text className={styles.descText}>{job.description}</Text>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>技能要求</View>
        <View className={styles.tagsList}>
          {job.tags.map((tag, index) => (
            <Tag key={index} text={tag} type="primary" size="md" />
          ))}
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>公司福利</View>
        <View className={styles.benefitsList}>
          {job.benefits.map((benefit, index) => (
            <View key={index} className={styles.benefitItem}>
              <Text>✓</Text>
              <Text>{benefit}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>工作地址</View>
        <View className={styles.addressCard}>
          <Text className={styles.addressIcon}>📍</Text>
          <View>
            <Text className={styles.addressText}>{job.address}</Text>
            <Text
              style={{
                display: 'inline-block',
                marginTop: 16,
                padding: '8rpx 20rpx',
                backgroundColor: '#EFF6FF',
                color: '#2563EB',
                fontSize: 24,
                borderRadius: 8
              }}
            >
              🚇 查看地图导航
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View
          className={classnames(styles.btn, styles.btnOutline)}
          onClick={handleContact}
        >
          <View className={styles.btnText}>
            <Text>💬 联系HR</Text>
          </View>
        </View>
        <View
          className={classnames(styles.btn, styles.btnPrimary)}
          onClick={handleApply}
        >
          <View className={styles.btnText}>
            <Text>{applied ? '✅ 已投递' : '📨 立即投递'}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default JobDetailPage;
