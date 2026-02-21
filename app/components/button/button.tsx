"use client";

import React from "react";
import styles from "./styles.module.scss";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "dark";
  children: React.ReactNode;
};

export const Button = ({ variant = "primary", children, ...props }: ButtonProps) => {
  const buttonClass = variant === "dark" ? styles.btnDark : styles.btn;

  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  );
};
