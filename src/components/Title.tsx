/*
  Title component
  - Displays its children inside an H1 with Tailwind styling
  - Accepts an optional className for customization (not required here)
*/
import React from 'react';

export type TitleProps = {
  children: React.ReactNode;
  className?: string;
};

const Title: React.FC<TitleProps> = ({ children, className = '' }) => {
  return (
    <h1 className={`text-5xl font-extrabold tracking-tight text-gray-900 ${className}`}>
      {children}
    </h1>
  );
};

export default Title;
