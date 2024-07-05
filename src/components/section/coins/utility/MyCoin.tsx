import { IconMagnerCoin, IconTicketCoupon } from "@/components/icons";
import { ROUTES } from "@/constant/routes";
import { TAB_COIN } from "@/constant/tab";
import { FormatNumber } from "@/helpers/common";
import { useAuth } from "@/hooks/auth";
import { useRouter } from "next/router";
import React from "react";

export const MyCoin = () => {
  const router = useRouter();
  const { isCoin } = useAuth();

  const urlCoin = (query: string) => {
    router.query.tab = query.toString();
    router.push(
      {
        pathname: ROUTES.COINS,
        query: { ...router.query },
      },
      undefined,
      { shallow: true },
    );
  };
  return (
    <div className="max-w-md overflow-hidden mx-auto rounded-lg bg-white/90 drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
      <div className="flex justify-between px-2 py-1 font-black">
        <div>
          <div className="flex items-center gap-2 sm:text-lg">
            <p>Coin Saya</p>
            <p>{FormatNumber(isCoin)}</p>
            <IconMagnerCoin />
          </div>
          {/* <p className="text-[8px]/[5px] text-brand-muted">
            Berlaku Hingga Seumur Hidup
          </p> */}
        </div>
        <div className="flex items-center">
          <button
            className={`flex items-center gap-1 sm:gap-2 ${
              router.query.tab === TAB_COIN.exchanged && "text-brand"
            }`}
            onClick={() => urlCoin(TAB_COIN.exchanged)}
          >
            <p>Kupon Saya</p>
            <span className="font-black sm:scale-125 text-brand">
              <IconTicketCoupon />
            </span>
          </button>
        </div>
      </div>
      <div className="flex font-semibold border-t h-9 border-brand">
        <button
          className={`w-full transition-all duration-300 hover:bg-brand hover:text-white ${
            !router.query.tab && "text-brand"
          }`}
          onClick={() => {
            router.push(ROUTES.COINS, undefined, { shallow: true });
          }}
        >
          Tukar Coin
        </button>
        <div className="w-[1px] bg-brand" />
        <button
          className={`w-full transition-all duration-300 hover:bg-brand hover:text-white ${
            router.query.tab === TAB_COIN.history && "text-brand"
          }`}
          onClick={() => {
            urlCoin(TAB_COIN.history);
          }}
        >
          Riwayat
        </button>
      </div>
    </div>
  );
};
