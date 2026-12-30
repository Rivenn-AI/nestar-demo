import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Container, Stack } from "@mui/material";
import { NextPage } from "next";

const PropertyList: NextPage = () => {
  return (
    <div style={{ margin: "28px 8" }}>
      <Stack className="container"></Stack>PROPERTY LIST
    </div>
  );
};

export default withLayoutBasic(PropertyList);
