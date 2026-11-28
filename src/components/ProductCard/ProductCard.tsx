"use client";
import { Product } from "@/types/product";
import { Box, Chip, Typography } from "@mui/material";
import GradeIcon from "@mui/icons-material/Grade";

import Image from "next/image";
import Link from "next/link";
import * as styles from "./ProductCard.style";

export function ProductCard({ product }: { product: Product }) {
  const firstImage = product.images[0];

  return (
    <Box key={product.id} sx={styles.mainContainer}>
      {firstImage && (
        <Box
          component={Link}
          href={`/${product.id}`}
          sx={styles.imageContainer}
        >
          <Chip
            label={
              <Box sx={styles.ratingChipContentContainer}>
                <GradeIcon sx={{ fontSize: "14px" }} />
                <Typography sx={{ fontSize: "14px" }}>
                  {product.rating}
                </Typography>
              </Box>
            }
            variant="filled"
            size="small"
            sx={styles.ratingChip}
          />
          <Image
            loading="eager"
            src={firstImage}
            alt={product.name}
            fill
            sizes="(min-width: 1200px) 25vw, (min-width: 900px) 33vw, (min-width: 600px) 50vw, 85vw"
            style={{ objectFit: "cover" }}
          />
        </Box>
      )}

      <Box>
        <Typography>{product.name}</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          R$ {product.price}
        </Typography>
      </Box>
    </Box>
  );
}
