import { Image } from "@/components/utility";
import React from "react";
import {
  CoinExchanged,
  ExchangeCategory,
  HistoryCoin,
  MyCoin,
} from "./utility";
import { useRouter } from "next/router";
import { TAB_COIN } from "@/constant/tab";

export const SectionCoin = () => {
  const router = useRouter();

  const pageChildren = () => {
    switch (router.query.tab) {
      case TAB_COIN.history:
        return <HistoryCoin />;
      case TAB_COIN.exchanged:
        return <CoinExchanged />;
      default:
        return <ExchangeCategory />;
    }
  };
  return (
    <div>
      <div className="aspect-[2/1] relative">
        <Image
          alt="Banner"
          src={`https://sin1.contabostorage.com/10162138889b4438bab811ecee1a60ce:magner-dev/asset/banner-coin-white.jpeg`}
          className="object-cover object-center w-full h-full"
        />
        <div className="absolute w-full px-2 -bottom-9">
          <MyCoin />
        </div>
      </div>
      <div className="mt-12">{pageChildren()}</div>
    </div>
  );
};
