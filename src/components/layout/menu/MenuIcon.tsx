import { URL_CDN } from "@/lib/config";
import Image from "next/image";
import React from "react";

export const MenuIcon = () => {
  return (
    <div className="relative h-8 md:h-10 lg:h-12 aspect-[4/1]">
      <Image
        src={URL_CDN + "/asset/b-logo.png"}
        alt="Magnercare Logo"
        // className="h-8 sm:h-10 md:h-12"
        fill
        placeholder="empty"
        priority
        sizes="(max-width: 768px) 100vw"
        style={{
          objectFit: "contain",
        }}
      />
    </div>
  );
};
