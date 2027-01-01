import { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from '@router/AppRoutes';
import type { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';

import { DemoNotice } from './_components/demo-notice/DemoNotice';
import { Loader } from './_components/loader/Loader';
import styles from './App.module.less';
import { auth } from './firebase/firebase';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  return (
    <div className={styles.App}>
      <DemoNotice />
      <div className={styles.content}>
        {loading ? (
          <Loader />
        ) : (
          <BrowserRouter
            basename={import.meta.env.BASE_URL}
          >
            <AppRoutes user={user} />
          </BrowserRouter>
        )}
      </div>
    </div>
  );
}
