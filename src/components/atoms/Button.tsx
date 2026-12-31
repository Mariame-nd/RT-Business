import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./atoms.module.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "outline" | "icon";
};

export function Button({ children, variant = "primary", className = "", ...props }: Props) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
