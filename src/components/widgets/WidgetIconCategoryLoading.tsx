import Image, { StaticImageData } from "next/image";
import React from "react";
import Skeleton from "react-loading-skeleton";

export const WidgetIconCategoryLoading = () => {
  return (
    <div className="flex flex-col items-center max-w-max">
      <Skeleton className="border relative rounded-xl h-12 p-1 aspect-[1/1]" />
      <p className="w-full text-brand-muted">
        <Skeleton />
      </p>
    </div>
  );
};
