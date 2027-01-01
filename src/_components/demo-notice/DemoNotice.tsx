import styles from './DemoNotice.module.less';

export const DemoNotice = () => {
  if (import.meta.env.VITE_SHOW_DEMO_NOTICE !== 'true') {
    return null;
  }

  return (
    <p
      role='note'
      className={styles.DemoNotice}
    >
      Demo version, work in progress. Please don't enter
      real financial data.
    </p>
  );
};
