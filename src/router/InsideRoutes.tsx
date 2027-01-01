import { Navigate, Route, Routes } from 'react-router-dom';
import { Loader } from '@components/loader/Loader';
import { auth } from '@fb/firebase';
import OnboardingPage from '@inside/onboarding/OnboardingPage';
import Profile from '@inside/profile/Profile';
import { Settings } from '@pages/inside/settings/Settings';
import { skipToken } from '@reduxjs/toolkit/query';
import { useGetUserDocQuery } from '@store/api/user';
import { Button } from '@ui/buttons/button/Button';
import { FormError } from '@ui/form/error/FormError';

export default function InsideRoutes() {
  const firebaseUser = auth.currentUser;

  const {
    data: userDoc,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetUserDocQuery(firebaseUser?.uid ?? skipToken);

  const onboardingCompleted =
    !isLoading && userDoc?.onboardingCompleted;

  if (isLoading) return <Loader />;

  // A failed request must not look like a new user: onboarding
  // would overwrite the saved data
  if (error && !userDoc) {
    return (
      <div>
        <FormError>{error.message}</FormError>
        <Button
          onClick={() => refetch()}
          disabled={isFetching}
        >
          Try again
        </Button>{' '}
        <Button
          variant='alt'
          onClick={() => auth.signOut()}
        >
          Sign out
        </Button>
      </div>
    );
  }

  if (onboardingCompleted) {
    return (
      <Routes>
        <Route
          path='/profile'
          element={<Profile />}
        />
        <Route
          path='/settings'
          element={<Settings />}
        />
        <Route
          path='*'
          element={<Navigate to='/profile' />}
        />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route
        path='/onboarding'
        element={<OnboardingPage />}
      />
      <Route
        path='*'
        element={<Navigate to='/onboarding' />}
      />
    </Routes>
  );
}
