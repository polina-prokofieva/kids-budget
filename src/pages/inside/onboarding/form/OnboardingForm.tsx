import { type FormEvent, useMemo, useState } from 'react';
import {
  type SubmitHandler,
  useForm,
} from 'react-hook-form';
import { useSetUserDocMutation } from '@store/api/user';
import { FormError } from '@ui/form/error/FormError';

import { ONBOARDING_STEPS } from '../_consts/steps';
import type { OnboardingValues } from '../_types/form';
import styles from './OnboardingForm.module.less';

export default function OnboardingForm() {
  const {
    register,
    watch,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<OnboardingValues>({ mode: 'onChange' });

  const [setUserDoc, { isLoading, error }] =
    useSetUserDocMutation();

  const [step, setStep] = useState<number>(0);

  const StepComponent = ONBOARDING_STEPS[step].component;
  const currentFieldName = ONBOARDING_STEPS[step].name;

  const goToNextStep = async () => {
    const isValid = await trigger(currentFieldName);

    if (isValid && step < ONBOARDING_STEPS.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const goToPreviousStep = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const isFirst = useMemo(() => step === 0, [step]);
  const isLast = useMemo(
    () => step === ONBOARDING_STEPS.length - 1,
    [step],
  );

  const submit: SubmitHandler<OnboardingValues> = async (
    values: OnboardingValues,
  ) => {
    await setUserDoc(values);
  };

  // Enter submits the form on any step, so save only on the last one
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (isLast) return handleSubmit(submit)(event);

    event.preventDefault();
    return goToNextStep();
  };

  return (
    <form onSubmit={onSubmit}>
      <StepComponent
        name={currentFieldName}
        register={register}
        watch={watch}
        errors={errors}
      />

      {error && <FormError>{error.message}</FormError>}

      <p className={styles.buttons}>
        {!isFirst && (
          <button
            type='button'
            onClick={goToPreviousStep}
          >
            Back
          </button>
        )}

        {isLast ? (
          <button
            type='submit'
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save'}
          </button>
        ) : (
          <button
            type='button'
            onClick={goToNextStep}
            disabled={!!errors[currentFieldName]}
          >
            Next
          </button>
        )}
      </p>
    </form>
  );
}
