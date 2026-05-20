import { useParams } from "react-router-dom";
import SchemesPage from "./SchemesPage";

function CategorySchemesPage() {
  const { category } = useParams();
  return <SchemesPage key={category} />;
}

export default CategorySchemesPage;
