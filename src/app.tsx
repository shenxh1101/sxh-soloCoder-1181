import React, { useEffect } from 'react';
import { useDidShow, useDidHide } from '@tarojs/taro';
import { UserProvider } from './store/userContext';
import './app.scss';

function App(props) {
  useEffect(() => {
    console.log('[App] Initialized');
  }, []);

  useDidShow(() => {
    console.log('[App] Show');
  });

  useDidHide(() => {
    console.log('[App] Hide');
  });

  return (
    <UserProvider>
      {props.children}
    </UserProvider>
  );
}

export default App;
