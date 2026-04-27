import type {Metadata} from 'next';
import './globals.css';
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'FinPulse | Mobile Money Insights',
  description: 'Smart financial monitoring and transaction categorization',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2 border-b border-white/10 px-4 bg-white/5 backdrop-blur-2xl saturate-150 sticky top-0 z-50 transition-all duration-300">
              <SidebarTrigger className="-ml-1" />
              <div className="flex-1" />
              <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                <span className="hidden sm:inline">Last Sync: Today, 10:45 AM</span>
                <div className="h-4 w-px bg-border/50 hidden sm:block" />
                <span className="text-primary font-semibold">Status: Active</span>
              </div>
            </header>
            <main className="flex-1 p-4 md:p-8">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
