import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      light: "#3D3D3D",
      main: "#000000",
      dark: "#121212",
      contrastText: "#FFFFFF",
    },
    secondary: {
      light: "#F3F3F3",
      main: "#121212",
      dark: "#000000",
      contrastText: "#FFFFFF",
    },
    error: {
      light: "#FDA29B",
      main: "#D92D20",
      dark: "#B42318",
      contrastText: "#FFFFFF",
    },
    warning: {
      light: "#FEC84B",
      main: "#DC6803",
      dark: "#B54708",
      contrastText: "#FFFFFF",
    },
    info: {
      light: "#84CAFF",
      main: "#1570EF",
      dark: "#175CD3",
      contrastText: "#FFFFFF",
    },
    success: {
      light: "#6CE9A6",
      main: "#079455",
      dark: "#067647",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#111111",
      secondary: "#737373",
      disabled: "#A3A3A3",
    },
    divider: "#E5E5E5",
    action: {
      active: "#3D3D3D",
      hover: "rgba(0, 0, 0, 0.04)",
      selected: "rgba(0, 0, 0, 0.08)",
      disabled: "rgba(17, 17, 17, 0.26)",
      disabledBackground: "rgba(17, 17, 17, 0.12)",
      focus: "rgba(0, 0, 0, 0.12)",
    },
  },
});
