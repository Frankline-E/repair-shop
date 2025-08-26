import React from 'react';


type TemplateProps = {
  children: React.ReactNode;
};

const Template = ({ children }: TemplateProps) => {
  return (
    <div className='animate-apear'>
      { children }
    </div>
  );
};

export default Template;
