import React from 'react';

type PageHeaderProps = {
  title: string;
};

const PageHeader: React.FC<PageHeaderProps> = ({ title }) => {
  return (
    <div className="mb-8">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">{title}</h1>
    </div>
  );
};

export default PageHeader;