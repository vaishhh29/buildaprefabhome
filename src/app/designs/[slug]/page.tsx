import { useParams } from "react-router-dom";
import { designs } from "../../../data/designsData";
import ProductPage from "../ProductPage";

export default function DesignDetailPage() {
  const { category, slug } = useParams();

  const product = designs.find(
    (item) => item.category === category && item.slug === slug
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return <ProductPage data={product} />;
}
