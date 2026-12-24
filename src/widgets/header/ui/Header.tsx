import { NavLink } from 'react-router';
import { NavButton } from '@/shared/ui/nav-button';
import { APP_ROUTES } from '@/shared/config';
import { ActionButton } from '@/shared/ui/action-button';
import {
  SearchIcon,
  ProfileIcon,
  NotificationIcon,
  LogoImage,
} from '@/shared/assets';
import styles from './Header.module.scss';

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink className={styles.logo} to={APP_ROUTES.HOME}>
          <LogoImage />
        </NavLink>
        <div className={styles.nav_links}>
          <NavButton to={APP_ROUTES.FILMS}>Фильмы</NavButton>
          <NavButton to={APP_ROUTES.SERIES}>Сериалы</NavButton>
          <NavButton to={APP_ROUTES.SPECIALS}>Подборки</NavButton>
        </div>
      </nav>

      <div className={styles.actions}>
        <ActionButton>
          <SearchIcon /> Поиск
        </ActionButton>
        <ActionButton>
          <NotificationIcon />
        </ActionButton>
        <ActionButton variant="bordered">
          <ProfileIcon />
        </ActionButton>
      </div>
    </header>
  );
};

export { Header };
