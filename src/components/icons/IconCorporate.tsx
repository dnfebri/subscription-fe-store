/* eslint-disable @next/next/no-img-element */
import { URL_CDN } from "@/lib/config";
import React from "react";

export const IconCorporate = () => {
  return (
    <>
      <img
        src={URL_CDN + "/asset/b-logo.png"}
        alt="Bbiz Logo"
        className="h-12"
      />
    </>
  );
};
