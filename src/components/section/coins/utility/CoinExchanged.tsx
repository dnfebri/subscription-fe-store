import React, { useState } from "react";
import {
  TVoucherWidgetProps,
  VoucherWidget,
  VoucherWidgetLoading,
} from "./widget";
import { DUMMY_API } from "@/constant/dummy";
import { BsArrowLeftCircle } from "react-icons/bs";
import { DetailVoucher } from "./DetailVoucher";
import { useRouter } from "next/router";
import { Pagination } from "@/components/pagination";
import { IPagination } from "@/types";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { useQuery } from "@tanstack/react-query";
import { TCoinRedeem } from "@/types/tCoinReward";

const voucher: TVoucherWidgetProps[] = [
  {
    img: DUMMY_API.imgUrl(0),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "500",
    remaining: 15,
    status: "New",
  },
  {
    img: DUMMY_API.imgUrl(1),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "10",
    remaining: 15,
    status: "New",
  },
  {
    img: DUMMY_API.imgUrl(2),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "20",
    remaining: 15,
    status: "Expired",
  },
  {
    img: DUMMY_API.imgUrl(3),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "20",
    remaining: 15,
    status: "Proses",
  },
];

export const CoinExchanged = () => {
  const router = useRouter();
  const [isDetail, setIsDetail] = useState<number>();
  const [isLimit, setIsLimit] = useState("10");
  const [isPagination, setIsPagination] = useState<IPagination>();

  const getMyRedeem = async ({ queryKey }: any) => {
    const [_key, { pg }] = queryKey;
    let page = "";
    if (pg) {
      page = "&page=" + pg;
    }
    try {
      const response = await ApiAxios.get(`${ENDPOINT.coinReedem.DEFAULT}`);
      setIsPagination(response.data.metadata);
      return response.data.data;
    } catch (error) {
      console.log(error);
      return error;
    }
  };

  const { data, status } = useQuery<TCoinRedeem[]>({
    queryKey: ["getVoucherList", { pg: router.query.pg }],
    queryFn: key => getMyRedeem(key),
  });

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

  return (
    <div className="max-w-5xl px-2 py-2 mx-auto sm:px-4">
      {isDetail ? (
        <DetailVoucher
          isDetailId={isDetail}
          back={() => setIsDetail(undefined)}
        />
      ) : (
        <React.Fragment>
          <div className="flex items-center gap-2 hover:cursor-pointer">
            {/* <button>
              <BsArrowLeftCircle className="text-2xl" />
            </button> */}
            <h2 className="text-xl font-black">Kupon Saya</h2>
          </div>
          <div
            className={`grid flex-wrap justify-center ${
              data && data.length && "grid-cols-2"
            } gap-2 mt-4 md:flex md:justify-around`}
          >
            {status === "pending" ? (
              [...Array(4)].map((_, i) => <VoucherWidgetLoading key={i} />)
            ) : data && data.length ? (
              data.map((item, i) => (
                <VoucherWidget
                  key={i}
                  data={item.coin_reward}
                  myRedeem={item}
                  onClick={() => setIsDetail(item.id)}
                />
              ))
            ) : (
              <div className="grid h-28 place-items-center">
                <p className="text-xl font-bold text-center sm:text-3xl">
                  Belum ada Riwayat Tukar Kupon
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
        </React.Fragment>
      )}
    </div>
  );
};
