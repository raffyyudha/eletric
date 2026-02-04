import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ 
  title, 
  subtitle, 
  eyebrow,
  align = 'center',
  light = false 
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  return (
    <div className={`flex flex-col mb-16 ${alignmentClasses[align]} relative z-10 max-w-5xl mx-auto`}>
      {eyebrow && (
        <span className="flex items-center text-ls-red font-display font-bold text-xs tracking-[0.2em] uppercase mb-4">
          <span className="w-8 h-[2px] bg-ls-red mr-3"></span>
          {eyebrow}
          {align === 'center' && <span className="w-8 h-[2px] bg-ls-red ml-3"></span>}
        </span>
      )}
      <h2 className={`text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight ${light ? 'text-white' : 'text-ls-slate'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${align === 'center' ? 'max-w-2xl text-center' : 'max-w-3xl'} ${light ? 'text-gray-300' : 'text-ls-grey'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;