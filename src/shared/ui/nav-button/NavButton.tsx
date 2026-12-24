import { NavLink } from 'react-router';
import styles from './NavButton.module.scss';
import type { ReactNode } from 'react';

export interface NavButtonProps {
  to: string;
  children: ReactNode;
}

// ({ isActive }) => (isActive ? 'active' : '')

const NavButton = (props: NavButtonProps) => {
  const { to, children } = props;

  return (
    <NavLink
      className={({ isActive }) =>
        `${styles.navlink} ${isActive ? styles.active : ''}`
      }
      to={to}
    >
      {children}
    </NavLink>
  );
};

export { NavButton };
