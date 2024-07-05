import { DUMMY_API } from "@/constant/dummy";
import { Capitalize } from "@/helpers/common";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import {
  TVoucherWidgetProps,
  VoucherWidget,
  VoucherWidgetLoading,
} from "./widget";
import { DetailVoucher } from "./DetailVoucher";
import { BsArrowLeftCircle } from "react-icons/bs";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { IPagination } from "@/types";
import { Pagination } from "@/components/pagination";
import { useQuery } from "@tanstack/react-query";
import { TCoinRewardList } from "@/types/tCoinReward";

const voucher: TVoucherWidgetProps[] = [
  {
    img: DUMMY_API.imgUrl(0),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "500",
    remaining: 15,
  },
  {
    img: DUMMY_API.imgUrl(1),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "10",
    remaining: 15,
  },
  {
    img: DUMMY_API.imgUrl(2),
    text: "Kumpulkan Coin sebanyak2 nya untuk main slot",
    price: "20",
    remaining: 15,
  },
];

export const VoucherList = () => {
  const router = useRouter();
  const [isLimit, setIsLimit] = useState("12");
  const [isPagination, setIsPagination] = useState<IPagination>();
  const [isDetail, setIsDetail] = useState<number>();
  let category: string = router.query.ct as string;

  const getVoucherList = async ({ queryKey }: any) => {
    const [_key, { pg, slugKey }] = queryKey;
    let page = "";
    let slug = "";
    if (pg) {
      page = "&page=" + pg;
    }
    if (slugKey && slugKey !== "all") {
      slug = `&slug=${slugKey}`;
    }
    try {
      const response = await ApiAxios.get(
        `${ENDPOINT.coinRewards.DEFAULT}?limit=${isLimit}${page}${slug}`,
      );
      setIsPagination(response.data.metadata);
      return response.data.data;
    } catch (error) {
      console.log(getVoucherList);
      return error;
    }
  };

  const { data, status } = useQuery<TCoinRewardList[]>({
    queryKey: [
      "getVoucherList",
      { pg: router.query.pg, slugKey: router.query.ct },
    ],
    queryFn: key => getVoucherList(key),
  });

  const handleBack = () => {
    router.push(ROUTES.COINS, undefined, { shallow: true });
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

  return (
    <React.Fragment>
      {isDetail ? (
        <DetailVoucher
          isDetailId={isDetail}
          back={() => setIsDetail(undefined)}
        />
      ) : (
        <React.Fragment>
          <div className="flex items-center gap-2 hover:cursor-pointer">
            <button onClick={handleBack}>
              <BsArrowLeftCircle className="text-2xl" />
            </button>
            <h2 className="text-xl font-black">
              List Kupon {Capitalize(category)}
            </h2>
          </div>
          <div className="grid flex-wrap justify-center grid-cols-2 gap-2 mt-4 md:flex md:justify-around">
            {status === "pending"
              ? [...Array(4)].map((_, i) => <VoucherWidgetLoading key={i} />)
              : data &&
                data.map((item, idx) => (
                  <VoucherWidget
                    key={idx}
                    data={item}
                    onClick={() => setIsDetail(item.id)}
                  />
                ))}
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
    </React.Fragment>
  );
};
