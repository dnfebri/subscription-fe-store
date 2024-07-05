import React from "react";
import coin from "./COIN_magner.png";
import Image from "next/image";

export const IconMagnerCoin = () => {
  return (
    <div className="relative object-cover object-center w-5 aspect-square">
      <div className="absolute top-0 bottom-0 left-0 right-0" />
      <Image src={coin} alt="Magner coin" />
    </div>
  );
};
