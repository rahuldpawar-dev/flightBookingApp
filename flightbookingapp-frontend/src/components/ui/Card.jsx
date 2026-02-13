import React from 'react';

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const variants = {
    default: 'glass rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300',
    premium: 'glass rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-white/30',
    simple: 'bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-200',
  };

  return (
    <div 
      className={`${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;