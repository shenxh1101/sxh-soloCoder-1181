import React, { useState } from 'react';
import { View, Text, Input, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import classnames from 'classnames';

const JobPublishPage: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    salaryMin: '',
    salaryMax: '',
    city: '杭州市',
    district: '',
    address: '',
    experience: '',
    education: '',
    tags: [] as string[],
    description: '',
    benefits: [] as string[]
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const showPicker = (field: string, options: string[]) => {
    Taro.showActionSheet({
      itemList: options,
      success: (res) => {
        updateField(field, options[res.tapIndex]);
      }
    });
  };

  const addTag = () => {
    Taro.showModal({
      title: '添加标签',
      editable: true,
      placeholderText: '请输入标签',
      success: (res) => {
        if (res.confirm && res.content) {
          updateField('tags', [...formData.tags, res.content!]);
        }
      }
    });
  };

  const removeTag = (index: number) => {
    const newTags = [...formData.tags];
    newTags.splice(index, 1);
    updateField('tags', newTags);
  };

  const handleSave = () => {
    if (!formData.title) {
      Taro.showToast({ title: '请输入职位名称', icon: 'none' });
      return;
    }
    Taro.showLoading({ title: '发布中...' });
    setTimeout(() => {
      Taro.hideLoading();
      Taro.showToast({ title: '发布成功！', icon: 'success' });
      setTimeout(() => Taro.navigateBack(), 1500);
    }, 1000);
  };

  return (
    <View className={styles.page}>
      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>基本信息</View>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>职位名称</Text>
          <Input
            className={styles.formInput}
            placeholder="如：高级前端工程师"
            placeholderClass="input-placeholder"
            value={formData.title}
            onInput={(e) => updateField('title', e.detail.value)}
          />
        </View>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>薪资范围</Text>
          <View style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <Input
              className={styles.formInput}
              style={{ textAlign: 'center', color: '#EF4444', flex: 0.4 }}
              type="digit"
              placeholder="最低"
              value={formData.salaryMin}
              onInput={(e) => updateField('salaryMin', e.detail.value)}
            />
            <Text style={{ color: '#94A3B8', marginHorizontal: 8 }}>-</Text>
            <Input
              className={styles.formInput}
              style={{ textAlign: 'center', color: '#EF4444', flex: 0.4 }}
              type="digit"
              placeholder="最高"
              value={formData.salaryMax}
              onInput={(e) => updateField('salaryMax', e.detail.value)}
            />
            <Text style={{ color: '#EF4444', fontSize: 26, marginLeft: 8 }}>K/月</Text>
          </View>
        </View>
      </View>

      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>工作地点</View>
        <View className={styles.formItem} onClick={() => showPicker('district', ['西湖区', '滨江区', '余杭区', '拱墅区', '上城区', '萧山区'])}>
          <Text className={styles.formLabel}>所在区域</Text>
          {formData.district ? (
            <Text style={{ flex: 1, fontSize: 28, color: '#0F172A' }}>{formData.district}</Text>
          ) : (
            <Text className={styles.formPlaceholder}>请选择区域</Text>
          )}
          <Text className={styles.formArrow}>›</Text>
        </View>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>详细地址</Text>
          <Input
            className={styles.formInput}
            placeholder="如：文一西路969号"
            value={formData.address}
            onInput={(e) => updateField('address', e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>任职要求</View>
        <View className={styles.formItem} onClick={() => showPicker('experience', ['不限', '1-3年', '3-5年', '5-10年', '10年以上'])}>
          <Text className={styles.formLabel}>工作经验</Text>
          {formData.experience ? (
            <Text style={{ flex: 1, fontSize: 28, color: '#0F172A' }}>{formData.experience}</Text>
          ) : (
            <Text className={styles.formPlaceholder}>请选择经验要求</Text>
          )}
          <Text className={styles.formArrow}>›</Text>
        </View>
        <View className={styles.formItem} onClick={() => showPicker('education', ['不限', '大专', '本科', '硕士', '博士'])}>
          <Text className={styles.formLabel}>学历要求</Text>
          {formData.education ? (
            <Text style={{ flex: 1, fontSize: 28, color: '#0F172A' }}>{formData.education}</Text>
          ) : (
            <Text className={styles.formPlaceholder}>请选择学历要求</Text>
          )}
          <Text className={styles.formArrow}>›</Text>
        </View>
        <View className={styles.textareaItem}>
          <Text className={styles.textareaLabel}>技能标签</Text>
          <View className={styles.tagsWrap}>
            {formData.tags.map((tag, index) => (
              <View key={index} onClick={() => removeTag(index)}>
                <Tag text={tag + ' ✕'} type="primary" size="md" />
              </View>
            ))}
            <View className={styles.addTagBtn} onClick={addTag}>
              <Text>➕ 添加标签</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>职位描述</View>
        <View className={styles.textareaItem}>
          <Text className={styles.textareaLabel}>岗位描述</Text>
          <Textarea
            className={styles.textarea}
            placeholder="请详细描述岗位职责和任职要求..."
            value={formData.description}
            onInput={(e) => updateField('description', e.detail.value)}
            maxlength={2000}
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={classnames(styles.btn, styles.btnOutline)} onClick={() => Taro.navigateBack()}>
          <Text>取消</Text>
        </View>
        <View className={classnames(styles.btn, styles.btnPrimary)} onClick={handleSave}>
          <Text>立即发布</Text>
        </View>
      </View>
    </View>
  );
};

export default JobPublishPage;
