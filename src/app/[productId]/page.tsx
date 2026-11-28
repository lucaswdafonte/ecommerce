export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return (
    <div>
      <h1>Product Page</h1>
      <p>Product ID: {productId}</p>
    </div>
  );
}
