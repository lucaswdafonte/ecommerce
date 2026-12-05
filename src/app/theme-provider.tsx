"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { theme } from "@/constants/theme";

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
