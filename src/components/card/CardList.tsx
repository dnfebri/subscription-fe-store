import React, { ReactNode } from "react";

type TCardListProps = {
  variant?: "flex" | "grid";
  className?: string;
  children: ReactNode;
};

export const CardList = (props: TCardListProps) => {
  const { children, variant, className } = props;
  return (
    <div
      className={`w-full px-2 sm:px-4 py-2 rounded-xl shadow-card ${variant} ${className}`}
    >
      {children}
    </div>
  );
};
