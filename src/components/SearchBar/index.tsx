import React, { useState } from 'react';
import { View, Text, Input } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  showFilter?: boolean;
  onFilterClick?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = '搜索职位、公司、关键词',
  value,
  onChange,
  onSearch,
  showFilter = false,
  onFilterClick
}) => {
  const [inputValue, setInputValue] = useState(value || '');
  const [isFocused, setIsFocused] = useState(false);

  const handleInput = (e: any) => {
    const val = e.detail.value;
    setInputValue(val);
    onChange?.(val);
  };

  const handleConfirm = (e: any) => {
    onSearch?.(e.detail.value || inputValue);
  };

  const handleClear = () => {
    setInputValue('');
    onChange?.('');
  };

  return (
    <View className={styles.searchWrapper}>
      <View className={classnames(styles.searchBox, isFocused && styles.searchBoxFocused)}>
        <Text className={styles.searchIcon}>🔍</Text>
        <Input
          className={styles.searchInput}
          placeholder={placeholder}
          placeholderClass={styles.placeholder}
          value={inputValue}
          onInput={handleInput}
          onConfirm={handleConfirm}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          confirmType="search"
        />
        {inputValue && (
          <View className={styles.clearBtn} onClick={handleClear}>
            <Text className={styles.clearIcon}>✕</Text>
          </View>
        )}
      </View>
      {showFilter && (
        <View className={styles.filterBtn} onClick={onFilterClick}>
          <Text className={styles.filterIcon}>⚙️</Text>
          <Text className={styles.filterText}>筛选</Text>
        </View>
      )}
    </View>
  );
};

export default SearchBar;
