import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh, useReachBottom } from '@tarojs/taro';
import styles from './index.module.scss';
import SearchBar from '@/components/SearchBar';
import JobCard from '@/components/JobCard';
import Empty from '@/components/Empty';
import { mockJobs, cityOptions, salaryOptions, experienceOptions } from '@/data/jobs';
import { Job, FilterOption } from '@/types';
import { useUser } from '@/store/userContext';
import classnames from 'classnames';

type FilterTab = 'city' | 'salary' | 'experience';

const JobPage: React.FC = () => {
  const { currentUser, favoriteJobs } = useUser();
  const [keyword, setKeyword] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('city');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedSalary, setSelectedSalary] = useState('all');
  const [selectedExperience, setSelectedExperience] = useState('all');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  const loadJobs = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      let filtered = [...mockJobs];

      if (searchKeyword) {
        const kw = searchKeyword.toLowerCase();
        filtered = filtered.filter(
          job =>
            job.title.toLowerCase().includes(kw) ||
            job.companyName.toLowerCase().includes(kw) ||
            job.tags.some(tag => tag.toLowerCase().includes(kw)) ||
            job.description.toLowerCase().includes(kw)
        );
      }

      if (selectedCity !== 'all') {
        filtered = filtered.filter(job => job.district === selectedCity);
      }

      if (selectedSalary !== 'all') {
        const [min, max] = selectedSalary.split('-').map(Number);
        filtered = filtered.filter(
          job => job.salaryMin <= max && job.salaryMax >= min
        );
      }

      if (selectedExperience !== 'all') {
        filtered = filtered.filter(job => job.experience === selectedExperience);
      }

      setJobs(filtered);
      setLoading(false);
      Taro.stopPullDownRefresh();
      console.log('[Job] Loaded jobs:', filtered.length, 'filters:', { searchKeyword, selectedCity, selectedSalary, selectedExperience });
    }, 300);
  }, [searchKeyword, selectedCity, selectedSalary, selectedExperience]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  useDidShow(() => {
    console.log('[Job] Page show, favorite count:', favoriteJobs.length);
  });

  usePullDownRefresh(() => {
    loadJobs();
  });

  useReachBottom(() => {
    console.log('[Job] Reach bottom');
  });

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
  };

  const getFilterOptions = (): FilterOption[] => {
    switch (activeTab) {
      case 'city':
        return cityOptions;
      case 'salary':
        return salaryOptions;
      case 'experience':
        return experienceOptions;
      default:
        return [];
    }
  };

  const getSelectedValue = (): string => {
    switch (activeTab) {
      case 'city':
        return selectedCity;
      case 'salary':
        return selectedSalary;
      case 'experience':
        return selectedExperience;
      default:
        return 'all';
    }
  };

  const handleSelectFilter = (value: string) => {
    switch (activeTab) {
      case 'city':
        setSelectedCity(value);
        break;
      case 'salary':
        setSelectedSalary(value);
        break;
      case 'experience':
        setSelectedExperience(value);
        break;
    }
  };

  const scrollToTop = () => {
    Taro.pageScrollTo({
      scrollTop: 0,
      duration: 300
    });
  };

  const goToFavorites = () => {
    Taro.showToast({
      title: `已收藏 ${favoriteJobs.length} 个职位`,
      icon: 'none'
    });
  };

  const selectedFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCity !== 'all') count++;
    if (selectedSalary !== 'all') count++;
    if (selectedExperience !== 'all') count++;
    return count;
  }, [selectedCity, selectedSalary, selectedExperience]);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.welcome}>
          <View>
            <Text className={styles.welcomeText}>
              {currentUser.role === 'company' ? '您好，' + currentUser.name : 'Hi，' + currentUser.name + ' 👋'}
            </Text>
            <Text className={styles.subText}>
              {currentUser.role === 'company'
                ? '今天有新的候选人等您查看'
                : '为您找到 ' + mockJobs.length + ' 个本地好职位'}
            </Text>
          </View>
          <View className={styles.headerActions}>
            <View className={styles.headerIcon} onClick={goToFavorites}>
              <Text>❤️</Text>
            </View>
          </View>
        </View>
        <View className={styles.searchArea}>
          <SearchBar
            value={keyword}
            onChange={setKeyword}
            onSearch={handleSearch}
            showFilter={selectedFilterCount > 0}
            onFilterClick={() => {
              setSelectedCity('all');
              setSelectedSalary('all');
              setSelectedExperience('all');
            }}
          />
        </View>
      </View>

      <View className={styles.filterSection}>
        <View className={styles.filterTabs}>
          {(['city', 'salary', 'experience'] as FilterTab[]).map(tab => (
            <View
              key={tab}
              className={classnames(
                styles.filterTab,
                activeTab === tab && styles.filterTabActive
              )}
              onClick={() => setActiveTab(tab)}
            >
              <Text>
                {tab === 'city' ? '地区' : tab === 'salary' ? '薪资' : '经验'}
              </Text>
              <Text className={styles.filterTabIcon}>
                {activeTab === tab ? '▲' : '▼'}
              </Text>
            </View>
          ))}
        </View>
        <View className={styles.quickFilters}>
          {getFilterOptions().map(option => (
            <View
              key={option.value}
              className={classnames(
                styles.quickFilterItem,
                getSelectedValue() === option.value && styles.quickFilterItemActive
              )}
              onClick={() => handleSelectFilter(option.value)}
            >
              <Text>{option.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.listContainer}>
        <View className={styles.listHeader}>
          <Text className={styles.listTitle}>职位推荐</Text>
          <Text className={styles.listCount}>共 {jobs.length} 个</Text>
        </View>

        {loading ? (
          <View className={styles.loading}>加载中...</View>
        ) : jobs.length === 0 ? (
          <Empty text="没有找到匹配的职位" icon="🔍" />
        ) : (
          jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        )}
      </View>

      <View className={styles.floatingBtn} onClick={scrollToTop}>
        <Text className={styles.floatingIcon}>⬆️</Text>
      </View>
    </View>
  );
};

export default JobPage;
