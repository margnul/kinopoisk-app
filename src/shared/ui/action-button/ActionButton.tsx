import type { ReactNode, ButtonHTMLAttributes } from 'react';
import styles from './ActionButton.module.scss';
import clsx from 'clsx';

export interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'ghost' | 'bordered' | 'filled';
  isTextContent?: boolean;
}

export const ActionButton = (props: ActionButtonProps) => {
  const {
    children,
    variant = 'ghost',
    isTextContent = false,
    className,
    type = 'button',
    ...rest
  } = props;

  return (
    <button
      type={type}
      className={clsx(
        styles.button,
        styles[variant],
        isTextContent && styles['text-content'],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
