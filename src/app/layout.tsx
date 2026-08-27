import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { DemoGuide } from '@/components/layout/DemoGuide';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Project Lifecycle Management System (PLMS) | Integrated Platform',
  description:
    'Production prototype for the Project Lifecycle Management System integrated with University Collaboration and Industry Partnership modules.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-100 flex min-h-screen`}>
        <AppProvider>
          {/* Main App Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto space-y-8">
              {children}
            </main>
          </div>

          {/* Floating Acceptance Criteria Tour Guide */}
          <DemoGuide />
        </AppProvider>
      </body>
    </html>
  );
}
