// src/components/ui/card.tsx
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}
export const Card: React.FC<CardProps> = ({ className = "", children, ...props }) => (
  <div className={`rounded-2xl shadow-md p-4 bg-white ${className}`} {...props}>
    {children}
  </div>
);

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export const CardHeader: React.FC<CardHeaderProps> = ({ className = "", children, ...props }) => (
  <div className={`mb-2 flex flex-col gap-1 ${className}`} {...props}>
    {children}
  </div>
);

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
export const CardTitle: React.FC<CardTitleProps> = ({ className = "", children, ...props }) => (
  <h2 className={`text-lg font-bold ${className}`} {...props}>{children}</h2>
);

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}
export const CardContent: React.FC<CardContentProps> = ({ className = "", children, ...props }) => (
  <div className={`mt-2 ${className}`} {...props}>{children}</div>
);
