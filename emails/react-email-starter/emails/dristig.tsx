import * as React from "react";
import { Html, Button } from "@react-email/components";

interface DristigProps {
  url: string;
}

export function Dristig(props: DristigProps) {
  const { url } = props;

  return (
    <Html lang="en">
      <Button href={url}>Click me</Button>
    </Html>
  );
}

export default Dristig;
