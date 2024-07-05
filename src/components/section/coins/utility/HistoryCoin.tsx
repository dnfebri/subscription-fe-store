import { Card, CardList } from "@/components/card";
import React, { useState } from "react";
import { CoinHistoryWidget, TCoinHistoryWidgetProps } from "../widget";
import { useQuery } from "@tanstack/react-query";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { useRouter } from "next/router";
import { Pagination } from "@/components/pagination";
import { IPagination } from "@/types";
import { ROUTES } from "@/constant/routes";
import { CoinHistoryWidgetLoading } from "../widget/CoinHistoryWidgetLoading";

export const HistoryCoin = () => {
  const router = useRouter();
  const [isLimit, setIsLimit] = useState("10");
  const [isPagination, setIsPagination] = useState<IPagination>();

  const getCoinHistory = async ({ queryKey }: any) => {
    const [_key, { pg }] = queryKey;
    let page = "";
    // if (router.query.pg) {
    if (pg) {
      page = "&page=" + pg;
    }
    try {
      const response = await ApiAxios.get(
        `${ENDPOINT.coin.mutation}?limit=${isLimit}${page}`,
      );
      setIsPagination(response.data.metadata);
      return response.data.data;
    } catch (error) {
      console.log("getCoinHistory", error);
      return error;
    } finally {
    }
  };

  const getIsPage = (cur: string) => {
    router.push(
      {
        pathname: ROUTES.COINS,
        query: { ...router.query, pg: cur },
      },
      undefined,
      { shallow: true },
    );
  };

  const { data, status } = useQuery<TCoinHistoryWidgetProps[]>({
    queryKey: ["getCoinHistory", { pg: router.query.pg }],
    queryFn: async key => {
      try {
        return getCoinHistory(key);
      } catch (error) {
        throw error;
      }
    },
  });

  return (
    <div className="max-w-xl p-2 mx-auto">
      <h2 className="text-xl font-black">Riwayat Coin</h2>
      <div className="grid gap-2 my-4">
        {status === "pending" ? (
          [...Array(4)].map((_, i) => <CoinHistoryWidgetLoading key={i} />)
        ) : data && data.length ? (
          data.map((item, idx) => <CoinHistoryWidget key={idx} data={item} />)
        ) : (
          <div className="grid h-28 place-items-center">
            <p className="text-xl font-bold text-center sm:text-3xl">
              Belum ada Riwayat Coin
            </p>
          </div>
        )}
      </div>
      <div
        className={`flex justify-center py-2 mt-4 ${
          (isPagination?.total || 0) < +isLimit && "hidden"
        } scale-75`}
      >
        <Pagination
          total_pages={isPagination?.total_pages || 0}
          getIsPage={getIsPage}
          currenPage={Number(router.query.pg) || 1}
        />
      </div>
    </div>
  );
};
