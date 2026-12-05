import { getProductById } from "@/lib/services/product-service";
import { Box, Typography } from "@mui/material";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = await getProductById(Number(productId));

  return (
    <Box>
      {product && (
        <Box>
          <Typography variant="h2">{product.name}</Typography>
          <Typography>{product.description}</Typography>
          <Typography>Price: ${product.price.toFixed(2)}</Typography>
        </Box>
      )}
      {!product && <Typography>Product not found.</Typography>}
    </Box>
  );
}
