import React from 'react';
import Background from './Background';

interface SectionProps {
  background?: any;
  container?: string;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ background, container = 'container', className, id, style, children }) => {
  return (
    <section className={className} id={id} style={style}>
      {background && typeof background === 'object' && (
        <Background {...background} />
      )}
      <div className={container === 'undefined' ? 'container' : container}>
        {children}
      </div>
    </section>
  );
};

export default Section;
