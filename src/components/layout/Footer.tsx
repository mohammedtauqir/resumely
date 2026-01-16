import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent border-t border-dashed mt-12">
      <div className="container mx-auto px-4 py-6 max-w-4xl text-center text-sm text-muted-foreground">
        <p>Copyright © {new Date().getFullYear()} Resumely. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
