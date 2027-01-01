import { NavLink } from 'react-router-dom';

import { TOP_MENU } from './_menu';
import styles from './Menu.module.less';

export const Menu = () => {
  return (
    <nav className={styles.Menu}>
      <ul>
        {TOP_MENU.map(({ label, path, Icon }) => (
          <li key={label}>
            <NavLink to={path}>
              <Icon
                className={styles.icon}
                aria-hidden
              />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};
