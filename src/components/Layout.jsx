import React from 'react';
import Sidebar from './Layout/Sidebar';
import Navbar from './Layout/Navbar';
import PageWrapper from './Layout/PageWrapper';

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50/30 font-sans">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <PageWrapper>
          {children}
        </PageWrapper>
      </main>
    </div>
  );
};

export default Layout;
