import { Box } from "@mui/material";
import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/ProductCard";

import { getProducts } from "@/lib/services/product-service";

export default async function Home() {
  const products = await getProducts();
  const productElements = products.map((product) => (
    <ProductCard key={product.id} product={product} />
  ));

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4, p: 4 }}>
      <Carousel>{productElements}</Carousel>
    </Box>
  );
}
