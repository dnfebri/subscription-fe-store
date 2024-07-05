import { IconMagnerCoin } from "@/components/icons";
import { COIN } from "@/constant/coin";
import { ExpiredImage } from "@/image";
import { TCoinRedeem, TCoinRewardList } from "@/types/tCoinReward";
import React, { useState } from "react";

export type TVoucherWidgetProps = {
  img: string;
  price: string;
  text: string;
  remaining: number;
  status?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
};

export const VoucherWidget = (props: {
  data: TCoinRewardList;
  myRedeem?: TCoinRedeem;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}) => {
  const { data, onClick, myRedeem } = props;
  const { item_remaining, name, thumbnail, minimum_coin } = data;

  return (
    <div
      className={`aspect-[2/1] rounded-lg w-full sm:max-w-[18rem] relative overflow-hidden bg-cover bg-center shadow-card mb-4 ${
        myRedeem?.status.toLowerCase() !== COIN.status.expired &&
        onClick &&
        "cursor-pointer hover:shadow-brand"
      } transition-all duration-300`}
      style={{
        backgroundImage: `url(${
          process.env.NEXT_PUBLIC_URL_CDN
        }/${thumbnail.replaceAll(" ", "%20")})`,
      }}
      onClick={
        myRedeem?.status.toLowerCase() !== COIN.status.expired
          ? onClick
          : undefined
      }
    >
      {!myRedeem?.status ? (
        <div className="absolute right-0 flex gap-2 px-2 py-1 rounded-l-lg bg-white/70 sm:min-w-[5rem] justify-end top-3">
          <p className="font-bold">{minimum_coin}</p>
          <IconMagnerCoin />
        </div>
      ) : myRedeem?.status.toLowerCase() === COIN.status.expired ? (
        <div className="absolute top-0 bottom-0 left-0 right-0 z-10 grid bg-white/30 place-items-center">
          <div className="scale-125">
            <ExpiredImage />
          </div>
        </div>
      ) : (
        <div
          className={`absolute right-0 flex gap-2 px-2 py-1 rounded-l-lg sm:min-w-[5rem] justify-center top-3
          ${
            (myRedeem?.status.toLowerCase() !== COIN.status.pending &&
              "bg-yellow-600") ||
            (myRedeem?.status.toLowerCase() !== COIN.status.proses &&
              "bg-blue-600")
          }
        `}
        >
          <p className="text-white">{myRedeem?.status}</p>
        </div>
      )}
      <div className="text-[10px]/[10px] sm:text-xs gap-4 absolute bottom-0 left-0 right-0 p-2 min-h-[3rem] bg-white/70 rounded-t-xl flex items-center justify-between">
        <p className="min-h-[1rem] w-full">{name}</p>
        <div className="text-center">
          <p>Tersisa</p>
          <p>{item_remaining}</p>
        </div>
      </div>
    </div>
  );
};
