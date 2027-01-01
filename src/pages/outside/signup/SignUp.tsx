import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useSignUpMutation } from '@store/api/auth';
import { FormError } from '@ui/form/error/FormError';

type Inputs = {
  name: string;
  email: string;
  password: string;
};

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const [signUp, { isLoading, error }] =
    useSignUpMutation();

  const onSubmit = (data: Inputs) => {
    signUp(data);
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder='Name'
          defaultValue=''
          {...register('name', { required: true })}
        />
        {errors.name && (
          <FormError>Name is required</FormError>
        )}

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
          type='password'
          defaultValue=''
          {...register('password', { required: true })}
        />
        {errors.password && (
          <FormError>Password is required</FormError>
        )}

        {error && <FormError>{error.message}</FormError>}

        <button
          type='submit'
          disabled={isLoading}
        >
          {isLoading ? 'Creating...' : 'Create Account'}
        </button>
      </form>
      <p>
        Already have an account? Please{' '}
        <Link to='/signin'>Sign in</Link>
      </p>
    </div>
  );
}
