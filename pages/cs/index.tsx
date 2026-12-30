import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Stack } from "@mui/material";
import { NextPage } from "next";
import { useState } from "react";

const CS: NextPage = () => {
  const [title, setTitle] = useState<string>("hello");

  return (
    <div style={{ margin: "28px 8" }}>
      <Stack className="container"></Stack>CS Senter
    </div>
  );
};

export default withLayoutBasic(CS);
