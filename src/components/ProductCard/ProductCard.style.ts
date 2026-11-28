export const mainContainer = {
  p: 2,
  display: "flex",
  flexDirection: "column",
  gap: 2,
  flex: {
    lg: "0 0 calc((100% - 3 * 20px) / 4)",
    md: "0 0 calc((100% - 3 * 20px) / 3)",
    sm: "0 0 calc((100% - 3 * 20px) / 2)",
    xs: "85%",
  },
};

export const imageContainer = {
  width: "100%",
  height: "auto",
  aspectRatio: "1 / 1",
  position: "relative",
  border: "1px solid",
  borderColor: "divider",
  backgroundColor: "background.default",
  cursor: "pointer",
};

export const ratingChip = {
  margin: 1,
  borderRadius: 1,
  backgroundColor: "action.selected",
};

export const ratingChipContentContainer = {
  display: "flex",
  alignItems: "center",
  gap: 0.5,
};
