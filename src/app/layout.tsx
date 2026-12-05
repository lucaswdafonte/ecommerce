import { AppThemeProvider } from "@/app/theme-provider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <AppThemeProvider>{children}</AppThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
