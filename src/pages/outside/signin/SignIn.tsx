import {
  type SubmitHandler,
  useForm,
} from 'react-hook-form';
import { Link } from 'react-router-dom';
import {
  useSignInAsGuestMutation,
  useSignInMutation,
} from '@store/api/auth';
import { Button } from '@ui/buttons/button/Button';
import { FormError } from '@ui/form/error/FormError';

import styles from './SignIn.module.less';

const isDemoSignInEnabled =
  import.meta.env.VITE_ENABLE_DEMO_SIGN_IN === 'true';

type Inputs = {
  email: string;
  password: string;
};

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const [signIn, { isLoading, error }] =
    useSignInMutation();

  const [
    signInAsGuest,
    { isLoading: isGuestLoading, error: guestError },
  ] = useSignInAsGuestMutation();

  const onSubmit: SubmitHandler<Inputs> = async (
    data: Inputs,
  ) => {
    signIn(data);
  };

  return (
    <div className={styles.SignIn}>
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder='Email'
          defaultValue=''
          {...register('email', { required: true })}
        />
        {errors.email && (
          <FormError>Email is required</FormError>
        )}

        <input
          placeholder='Password'
          defaultValue=''
          {...register('password', { required: true })}
          type='password'
        />
        {errors.password && (
          <FormError>Password is required</FormError>
        )}

        {error && <FormError>{error.message}</FormError>}

        <button
          type='submit'
          disabled={isLoading || isGuestLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {isDemoSignInEnabled && (
        <div className={styles.demo}>
          <Button
            type='button'
            variant='alt'
            onClick={() => signInAsGuest()}
            disabled={isLoading || isGuestLoading}
          >
            {isGuestLoading
              ? 'Opening demo...'
              : 'Try demo'}
          </Button>
          {guestError && (
            <FormError>{guestError.message}</FormError>
          )}
        </div>
      )}

      <p className={styles.link}>
        <Link to='/signup'>Sign up</Link>
      </p>
    </div>
  );
};

export default SignIn;
