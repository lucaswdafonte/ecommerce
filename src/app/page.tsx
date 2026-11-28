"use client";
import { Box } from "@mui/material";
import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/constants/constants";

export default function Home() {
  const productElements = PRODUCTS.map((product) => (
    <ProductCard key={product.id} product={product} />
  ));

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4, p: 4 }}>
      <Carousel>{productElements}</Carousel>
    </Box>
  );
}
