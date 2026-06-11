import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '../Tag';
import { Job } from '@/types';
import { formatSalary } from '@/utils';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

interface JobCardProps {
  job: Job;
  showFavorite?: boolean;
  onClick?: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, showFavorite = true, onClick }) => {
  const { favoriteJobs, toggleFavorite } = useUser();
  const isFavorited = favoriteJobs.includes(job.id);

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/job-detail/index?id=${job.id}`
      });
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(job.id);
    Taro.showToast({
      title: isFavorited ? '已取消收藏' : '已收藏',
      icon: 'none'
    });
  };

  return (
    <View className={styles.jobCard} onClick={handleCardClick}>
      <View className={styles.cardHeader}>
        <View className={styles.headerLeft}>
          <Text className={styles.jobTitle}>{job.title}</Text>
          <View className={styles.headerTags}>
            {job.isHot && <Tag text="热门" type="hot" size="sm" />}
            {job.isUrgent && <Tag text="急招" type="danger" size="sm" />}
          </View>
        </View>
        <Text className={styles.salary}>{formatSalary(job.salaryMin, job.salaryMax, job.salaryType)}</Text>
      </View>

      <View className={styles.jobMeta}>
        <Text className={styles.metaText}>{job.city} · {job.district}</Text>
        <Text className={styles.metaDivider}>|</Text>
        <Text className={styles.metaText}>{job.experience}</Text>
        <Text className={styles.metaDivider}>|</Text>
        <Text className={styles.metaText}>{job.education}</Text>
      </View>

      <View className={styles.tagsRow}>
        {job.tags.slice(0, 4).map((tag, index) => (
          <Tag key={index} text={tag} type="primary" size="sm" />
        ))}
      </View>

      <View className={styles.divider} />

      <View className={styles.companyRow}>
        <Image className={styles.companyLogo} src={job.companyLogo} mode="aspectFill" />
        <View className={styles.companyInfo}>
          <Text className={styles.companyName}>{job.companyName}</Text>
          <Text className={styles.companyMeta}>{job.companyIndustry} · {job.companySize}</Text>
        </View>
        {showFavorite && (
          <View
            className={classnames(styles.favoriteBtn, isFavorited && styles.favorited)}
            onClick={handleFavoriteClick}
          >
            <Text className={styles.favoriteIcon}>{isFavorited ? '❤️' : '🤍'}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default JobCard;
