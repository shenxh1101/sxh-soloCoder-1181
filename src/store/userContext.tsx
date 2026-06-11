import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface UserContextType {
  currentUser: User;
  switchRole: (role: UserRole) => void;
  favoriteJobs: string[];
  toggleFavorite: (jobId: string) => void;
  blackList: string[];
  toggleBlacklist: (userId: string) => void;
}

const defaultUser: User = {
  id: 'u1',
  role: 'jobseeker',
  name: '张三',
  avatar: 'https://picsum.photos/id/64/200/200',
  phone: '138****8888',
  email: 'zhangsan@example.com'
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(defaultUser);
  const [favoriteJobs, setFavoriteJobs] = useState<string[]>(['1', '3']);
  const [blackList, setBlackList] = useState<string[]>([]);

  const switchRole = (role: UserRole) => {
    if (role === 'company') {
      setCurrentUser({
        ...defaultUser,
        id: 'c1',
        role: 'company',
        name: '张经理',
        avatar: 'https://picsum.photos/id/64/200/200',
      });
    } else {
      setCurrentUser(defaultUser);
    }
  };

  const toggleFavorite = (jobId: string) => {
    setFavoriteJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const toggleBlacklist = (userId: string) => {
    setBlackList(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  return (
    <UserContext.Provider value={{
      currentUser,
      switchRole,
      favoriteJobs,
      toggleFavorite,
      blackList,
      toggleBlacklist
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
