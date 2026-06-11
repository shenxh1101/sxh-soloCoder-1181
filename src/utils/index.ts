export const formatSalary = (min: number, max: number, type: 'monthly' | 'yearly' | 'daily' = 'monthly'): string => {
  const suffix = type === 'monthly' ? 'k/月' : type === 'yearly' ? 'k/年' : '元/天';
  return `${min}-${max}${suffix}`;
};

export const formatSalaryRange = (min: number, max: number): string => {
  return `${min}-${max}k`;
};

export const formatTime = (timeStr: string): string => {
  const date = new Date(timeStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return timeStr.split(' ')[1] || '今天';
  } else if (days === 1) {
    return '昨天';
  } else if (days < 7) {
    return `${days}天前`;
  } else if (days < 30) {
    return `${Math.floor(days / 7)}周前`;
  } else {
    return timeStr.split(' ')[0];
  }
};

export const formatInterviewDateTime = (dateTimeStr: string): { date: string; time: string } => {
  const parts = dateTimeStr.split(' ');
  return {
    date: parts[0] || '',
    time: parts[1] || ''
  };
};

export const getWeekday = (dateStr: string): string => {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const date = new Date(dateStr);
  return days[date.getDay()];
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 10);
};

export const debounce = <T extends (...args: any[]) => any>(fn: T, delay: number): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const formatWorkDuration = (start: string, end: string): string => {
  const startParts = start.split('-');
  const endParts = end === '至今' ? [new Date().getFullYear().toString(), (new Date().getMonth() + 1).toString()] : end.split('-');
  const startYear = parseInt(startParts[0]);
  const startMonth = parseInt(startParts[1]);
  const endYear = parseInt(endParts[0]);
  const endMonth = parseInt(endParts[1]);
  let months = (endYear - startYear) * 12 + (endMonth - startMonth);
  const years = Math.floor(months / 12);
  months = months % 12;
  if (years === 0) {
    return `${months}个月`;
  } else if (months === 0) {
    return `${years}年`;
  }
  return `${years}${months}个月`;
};
