import type { Metadata } from 'next';
import './globals.css';
import { StateProvider } from '@/context/StateContext';
import { Navbar } from '@/components/layout/Navbar';
import { ScenarioRunnerBar } from '@/components/layout/ScenarioRunnerBar';
import { Footer } from '@/components/layout/Footer';
import { ToastContainer } from '@/components/ui/ToastContainer';

export const metadata: Metadata = {
  title: 'Industry Partnership Module | SIH26043',
  description: 'Smart India Hackathon 2024 - Industry Partnership & Commercialization Platform for University Innovations',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
        <StateProvider>
          <Navbar />
          <ScenarioRunnerBar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <ToastContainer />
        </StateProvider>
      </body>
    </html>
  );
}
