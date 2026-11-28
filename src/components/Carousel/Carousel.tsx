"use client";
import { Box, IconButton } from "@mui/material";
import useEmblaCarousel from "embla-carousel-react";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import { ReactNode } from "react";

export function Carousel({ children }: { children?: ReactNode }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();

  return (
    <Box
      sx={{
        postion: "relative",
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      <IconButton onClick={goToPrev} color="primary">
        <ArrowCircleLeftIcon sx={{ fontSize: "2rem" }} />
      </IconButton>
      <Box ref={emblaRef} sx={{ overflow: "hidden", padding: "0 50px" }}>
        <Box sx={{ display: "flex", gap: "20px" }}>{children}</Box>
      </Box>
      <IconButton onClick={goToNext} color="primary">
        <ArrowCircleRightIcon sx={{ fontSize: "2rem" }} />
      </IconButton>
    </Box>
  );
}
