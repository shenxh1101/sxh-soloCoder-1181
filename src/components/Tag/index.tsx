import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface TagProps {
  text: string;
  type?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'hot';
  size?: 'sm' | 'md';
}

const Tag: React.FC<TagProps> = ({ text, type = 'default', size = 'sm' }) => {
  return (
    <View className={classnames(
      styles.tag,
      styles[`tag${type.charAt(0).toUpperCase() + type.slice(1)}`],
      styles[`tag${size.charAt(0).toUpperCase() + size.slice(1)}`]
    )}>
      <Text className={styles.tagText}>{text}</Text>
    </View>
  );
};

export default Tag;
