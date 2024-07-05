import dynamic from "next/dynamic";
import React from "react";
const ChartOrgHierarchy = dynamic(
  () => import("@/components/d3Hierarchy").then(data => data.ChartOrgHierarchy),
  {
    ssr: false,
    suspense: false,
  },
);

export default function Hierarchy() {
  return (
    <div className="relative">
      <ChartOrgHierarchy className="w-full" />
    </div>
  );
}
