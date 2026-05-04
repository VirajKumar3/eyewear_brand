import React from 'react';

interface BackgroundProps {
  image?: string;
  className?: string;
  attrs?: React.HTMLAttributes<HTMLDivElement>;
  children?: React.ReactNode;
}

const Background: React.FC<BackgroundProps> = ({ image, className, attrs, children }) => {
  return (
    <div
      className={`bg-holder ${className || ''}`}
      style={{ backgroundImage: image ? `url(${image})` : undefined, ...attrs?.style }}
      {...attrs}
    >
      {children}
    </div>
  );
};

export default Background;
