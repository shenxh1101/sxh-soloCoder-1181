import React, { useState, useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import SearchBar from '@/components/SearchBar';
import Empty from '@/components/Empty';
import { mockConversations } from '@/data/messages';
import { Conversation } from '@/types';
import { formatTime } from '@/utils';
import classnames from 'classnames';

const MessagePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const [keyword, setKeyword] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);

  const totalUnread = useMemo(() => {
    return conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);
  }, [conversations]);

  const displayedConversations = useMemo(() => {
    let list = conversations;
    if (activeTab === 'unread') {
      list = list.filter(conv => conv.unreadCount > 0);
    }
    if (keyword) {
      const kw = keyword.toLowerCase();
      list = list.filter(
        conv =>
          conv.targetUser.name.toLowerCase().includes(kw) ||
          conv.lastMessage.toLowerCase().includes(kw)
      );
    }
    return list;
  }, [conversations, activeTab, keyword]);

  const handleConversationClick = (conv: Conversation) => {
    setConversations(prev =>
      prev.map(c =>
        c.id === conv.id ? { ...c, unreadCount: 0 } : c
      )
    );
    Taro.navigateTo({
      url: `/pages/chat/index?id=${conv.id}`
    });
  };

  const markAllRead = () => {
    setConversations(prev =>
      prev.map(c => ({ ...c, unreadCount: 0 }))
    );
    Taro.showToast({ title: '已全部标为已读', icon: 'success' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.pageTitle}>消息</Text>
        <View className={styles.searchWrap}>
          <SearchBar
            value={keyword}
            onChange={setKeyword}
            onSearch={setKeyword}
            placeholder="搜索联系人、消息"
          />
        </View>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(
            styles.tabItem,
            activeTab === 'all' && styles.tabItemActive
          )}
          onClick={() => setActiveTab('all')}
        >
          <Text>全部 {conversations.length > 0 ? `(${conversations.length})` : ''}</Text>
        </View>
        <View
          className={classnames(
            styles.tabItem,
            activeTab === 'unread' && styles.tabItemActive
          )}
          onClick={() => setActiveTab('unread')}
        >
          <Text>未读 {totalUnread > 0 ? `(${totalUnread})` : ''}</Text>
        </View>
        <View style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
          <Text
            style={{ fontSize: 24, color: totalUnread > 0 ? '#2563EB' : '#94A3B8' }}
            onClick={markAllRead}
          >
            全部已读
          </Text>
        </View>
      </View>

      <View className={styles.listSection} style={{ marginTop: 24 }}>
        {displayedConversations.length === 0 ? (
          activeTab === 'unread' ? (
            <View className={styles.noUnread}>
              <Text className={styles.noUnreadIcon}>🎉</Text>
              <Text className={styles.noUnreadText}>太棒了，没有未读消息</Text>
            </View>
          ) : (
            <Empty text="暂无消息" icon="💬" />
          )
        ) : (
          <View className={styles.conversationList} style={{ padding: 0 }}>
            {displayedConversations.map(conv => (
              <View
                key={conv.id}
                className={styles.conversationItem}
                onClick={() => handleConversationClick(conv)}
              >
                <View className={styles.avatarWrap}>
                  <Image
                    className={styles.avatar}
                    src={conv.targetUser.avatar}
                    mode="aspectFill"
                  />
                  {conv.unreadCount > 0 && (
                    <View className={styles.unreadBadge}>
                      <Text>{conv.unreadCount > 99 ? '99+' : conv.unreadCount}</Text>
                    </View>
                  )}
                </View>
                <View className={styles.convContent}>
                  <View className={styles.convHeader}>
                    <Text className={styles.convName}>{conv.targetUser.name}</Text>
                    <Text className={styles.convTime}>{formatTime(conv.lastMessageTime)}</Text>
                  </View>
                  {(conv.targetUser.companyName || conv.targetUser.position) && (
                    <Text className={styles.convMeta}>
                      {conv.targetUser.position}
                      {conv.targetUser.companyName ? ` · ${conv.targetUser.companyName}` : ''}
                    </Text>
                  )}
                  <Text className={styles.convMsg}>
                    {conv.unreadCount > 0 ? `[${conv.unreadCount}条] ` : ''}
                    {conv.lastMessage}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

export default MessagePage;
