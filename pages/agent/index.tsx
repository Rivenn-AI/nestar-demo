import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Stack } from "@mui/material";
import { NextPage } from "next";
import { useState } from "react";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const AgentList: NextPage = () => {
  const device = useDeviceDetect();
  const [title, setTitle] = useState<string>("hello");

  if (device === "mobile") {
    return <Stack>AGENTS LIST MOBILE</Stack>;
  } else {
    return (
      <div style={{ margin: "28px 8" }}>
        <Stack className="container"></Stack>AGENTS LIST
      </div>
    );
  }
};

export default withLayoutBasic(AgentList);
