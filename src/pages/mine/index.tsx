import React, { useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useUser } from '@/store/userContext';
import { mockApplications } from '@/data/interviews';
import { mockJobs } from '@/data/jobs';
import classnames from 'classnames';

interface MenuItemConfig {
  icon: string;
  iconBg: string;
  title: string;
  desc?: string;
  badge?: number;
  path?: string;
  action?: () => void;
}

const MinePage: React.FC = () => {
  const { currentUser, switchRole, favoriteJobs, blackList } = useUser();
  const isCompany = currentUser.role === 'company';

  const stats = useMemo(() => {
    if (isCompany) {
      const companyJobs = mockJobs.filter(j => j.companyId === currentUser.id);
      const pendingApplications = mockApplications.filter(
        a => a.companyId === currentUser.id && a.status === 'pending'
      );
      return [
        { number: companyJobs.length, label: '在招职位' },
        { number: mockApplications.filter(a => a.companyId === currentUser.id).length, label: '总投递' },
        { number: pendingApplications.length, label: '待处理' }
      ];
    } else {
      const myApplications = mockApplications.filter(a => a.jobSeekerId === currentUser.id);
      const myInterviews = myApplications.filter(a => a.status === 'interview').length;
      return [
        { number: myApplications.length, label: '投递记录' },
        { number: myInterviews, label: '面试邀请' },
        { number: favoriteJobs.length, label: '收藏职位' }
      ];
    }
  }, [isCompany, currentUser.id, favoriteJobs.length]);

  const jobseekerMenus: MenuItemConfig[] = [
    {
      icon: '📋',
      iconBg: '#EFF6FF',
      title: '我的投递',
      desc: '查看投递记录和状态',
      badge: mockApplications.filter(a => a.jobSeekerId === currentUser.id && a.status !== 'passed' && a.status !== 'rejected').length,
      action: () => {
        Taro.navigateTo({ url: '/pages/application/index' });
      }
    },
    {
      icon: '❤️',
      iconBg: '#FEF2F2',
      title: '收藏的职位',
      desc: `已收藏 ${favoriteJobs.length} 个职位`,
      action: () => {
        Taro.switchTab({ url: '/pages/job/index' });
      }
    },
    {
      icon: '👁️',
      iconBg: '#ECFDF5',
      title: '浏览历史',
      desc: '查看最近浏览的职位',
      action: () => {
        Taro.showToast({ title: '浏览历史开发中', icon: 'none' });
      }
    },
    {
      icon: '🔒',
      iconBg: '#FFFBEB',
      title: '隐私设置',
      desc: '管理简历可见性',
      action: () => {
        Taro.showToast({ title: '隐私设置开发中', icon: 'none' });
      }
    },
    {
      icon: '🚫',
      iconBg: '#FEF2F2',
      title: '黑名单',
      desc: `已屏蔽 ${blackList.length} 家企业`,
      action: () => {
        Taro.showToast({ title: '黑名单管理开发中', icon: 'none' });
      }
    }
  ];

  const companyMenus: MenuItemConfig[] = [
    {
      icon: '📝',
      iconBg: '#EFF6FF',
      title: '发布职位',
      desc: '发布新的招聘信息',
      action: () => {
        Taro.navigateTo({ url: '/pages/job-publish/index' });
      }
    },
    {
      icon: '📥',
      iconBg: '#ECFDF5',
      title: '投递管理',
      desc: '查看和管理候选人投递',
      badge: mockApplications.filter(a => a.companyId === currentUser.id && a.status === 'pending').length,
      action: () => {
        Taro.navigateTo({ url: '/pages/application/index' });
      }
    },
    {
      icon: '📊',
      iconBg: '#FFFBEB',
      title: '招聘数据',
      desc: '查看招聘效果数据',
      action: () => {
        Taro.showToast({ title: '数据统计开发中', icon: 'none' });
      }
    },
    {
      icon: '🏢',
      iconBg: '#F0FDF4',
      title: '公司信息',
      desc: '管理公司资料和认证',
      action: () => {
        Taro.showToast({ title: '公司信息开发中', icon: 'none' });
      }
    },
    {
      icon: '👥',
      iconBg: '#F0F9FF',
      title: '子账号管理',
      desc: '添加招聘团队成员',
      action: () => {
        Taro.showToast({ title: '子账号开发中', icon: 'none' });
      }
    }
  ];

  const settingsMenus: MenuItemConfig[] = [
    {
      icon: '⚙️',
      iconBg: '#F1F5F9',
      title: '通用设置',
      desc: '消息通知、账号安全',
      action: () => Taro.showToast({ title: '设置开发中', icon: 'none' })
    },
    {
      icon: '💬',
      iconBg: '#EFF6FF',
      title: '帮助与反馈',
      desc: '常见问题、意见反馈',
      action: () => Taro.showToast({ title: '帮助中心开发中', icon: 'none' })
    },
    {
      icon: 'ℹ️',
      iconBg: '#F0FDFA',
      title: '关于我们',
      desc: '版本信息、服务条款',
      action: () => Taro.showToast({ title: '关于我们开发中', icon: 'none' })
    }
  ];

  const menus = isCompany ? companyMenus : jobseekerMenus;

  const handleSwitchRole = () => {
    Taro.showActionSheet({
      itemList: ['求职者身份', '企业身份'],
      success: (res) => {
        if (res.tapIndex === 0) {
          switchRole('jobseeker');
          Taro.showToast({ title: '已切换为求职者身份', icon: 'success' });
        } else {
          switchRole('company');
          Taro.showToast({ title: '已切换为企业身份', icon: 'success' });
        }
      }
    });
  };

  const handleStatClick = (index: number) => {
    if (isCompany) {
      if (index === 0) {
        Taro.navigateTo({ url: '/pages/job-publish/index' });
      } else {
        Taro.navigateTo({ url: '/pages/application/index' });
      }
    } else {
      if (index === 0) {
        Taro.navigateTo({ url: '/pages/application/index' });
      } else if (index === 2) {
        Taro.switchTab({ url: '/pages/job/index' });
      }
    }
  };

  const renderMenu = (menu: MenuItemConfig, index: number) => (
    <View
      key={`${menu.title}-${index}`}
      className={styles.menuItem}
      onClick={menu.action}
    >
      <View className={styles.menuIcon} style={{ backgroundColor: menu.iconBg }}>
        <Text>{menu.icon}</Text>
      </View>
      <View className={styles.menuContent}>
        <Text className={styles.menuTitle}>{menu.title}</Text>
        {menu.desc && <Text className={styles.menuDesc}>{menu.desc}</Text>}
      </View>
      {menu.badge && menu.badge > 0 && (
        <View className={styles.menuBadge}>
          <Text>{menu.badge > 99 ? '99+' : menu.badge}</Text>
        </View>
      )}
      <Text className={styles.menuArrow}>›</Text>
    </View>
  );

  return (
    <View className={styles.page}>
      <View className={styles.profileHeader}>
        <View className={styles.roleSwitch} onClick={handleSwitchRole}>
          <Text>🔄</Text>
          <Text className={styles.roleSwitchText}>
            {isCompany ? '切换求职者' : '切换企业'}
          </Text>
        </View>
        <View className={styles.profileCard}>
          <Image
            className={styles.avatar}
            src={currentUser.avatar}
            mode="aspectFill"
          />
          <View className={styles.profileInfo}>
            <View className={styles.nameRow}>
              <Text className={styles.userName}>{currentUser.name}</Text>
              <View className={styles.roleTag}>
                <Text>{isCompany ? '🏢 企业用户' : '👤 求职者'}</Text>
              </View>
            </View>
            {isCompany ? (
              <>
                <Text className={styles.userDesc}>
                  {currentUser.id === 'c1' ? '阿里巴巴集团 · 技术招聘负责人' : '本地招聘企业'}
                </Text>
                <Text className={styles.userExtra}>
                  ✅ 企业已认证 · 发布了 {mockJobs.filter(j => j.companyId === currentUser.id).length} 个职位
                </Text>
              </>
            ) : (
              <>
                <Text className={styles.userDesc}>5年前端开发经验 · 本科 · 杭州</Text>
                <Text className={styles.userExtra}>
                  📄 简历完整度 85% · 期望薪资 20-30k
                </Text>
              </>
            )}
          </View>
        </View>
      </View>

      <View className={styles.statsCard}>
        {stats.map((stat, index) => (
          <View key={index} className={styles.statItem} onClick={() => handleStatClick(index)}>
            <Text className={styles.statNumber}>{stat.number}</Text>
            <Text className={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {isCompany && (
        <View className={styles.publishBtn} onClick={() => Taro.navigateTo({ url: '/pages/job-publish/index' })}>
          <Text>➕ 立即发布新职位</Text>
        </View>
      )}

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>
          <Text>{isCompany ? '招聘管理' : '求职管理'}</Text>
        </View>
        {menus.map((menu, index) => renderMenu(menu, index))}
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>
          <Text>设置与帮助</Text>
        </View>
        {settingsMenus.map((menu, index) => renderMenu(menu, index))}
      </View>
    </View>
  );
};

export default MinePage;
