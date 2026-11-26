"use client";
import { Box, IconButton } from "@mui/material";
import { Product } from "../page";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";

export function Carousel({ products }: { products: Product[] }) {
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
        <Box sx={{ display: "flex", gap: "20px" }}>
          {products.map((product) => {
            const firstImage = product.images[0];
            return (
              <Box
                key={product.id}
                sx={{
                  border: "1px solid",
                  borderRadius: 2,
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
                }}
              >
                {product.name}
                {firstImage && (
                  <Image
                    loading="eager"
                    src={firstImage}
                    alt={product.name}
                    width={200}
                    height={200}
                  />
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
      <IconButton onClick={goToNext} color="primary">
        <ArrowCircleRightIcon sx={{ fontSize: "2rem" }} />
      </IconButton>
    </Box>
  );
}
