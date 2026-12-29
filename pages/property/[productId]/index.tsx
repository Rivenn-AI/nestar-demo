import { useRouter } from "next/router";

const PropertyDetail = () => {
  console.log("Pages router");
  const { query } = useRouter();

  return <div>PROPERTY DETAIL: {query.productId}</div>;
};

export default PropertyDetail;
