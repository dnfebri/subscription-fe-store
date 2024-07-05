import React, { useEffect, useState } from "react";
import IconsFeature from "@/image/feature.png";
import {
  TWidgetIconCategoryProps,
  WidgetIconCategory,
} from "@/components/widgets";
import { useRouter } from "next/router";
import { VoucherList } from "./VoucherList";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { useQuery } from "@tanstack/react-query";
import { WidgetIconCategoryLoading } from "@/components/widgets/WidgetIconCategoryLoading";
import { AnimationComingSoonSection } from "@/components/animation";

const categoryAll = {
  name: "Feature",
  slug: "all",
  icon: IconsFeature,
};

export const ExchangeCategory = () => {
  const router = useRouter();
  const [setIsCategory] = useState<TWidgetIconCategoryProps[]>([]);

  const getCoinRewardCategory = async () => {
    try {
      const response = await ApiAxios.get(
        `${ENDPOINT.coinRewardsCategory.DEFAULT}`,
      );
      const data = response.data;
      return data;
    } catch (error) {
      console.log("getCoinRewardCategory", error);
      return error;
    } finally {
    }
  };

  const { data, status } = useQuery<TWidgetIconCategoryProps[]>({
    queryKey: ["getCoinHistory"],
    queryFn: getCoinRewardCategory,
  });

  return (
    <div className="max-w-5xl px-2 py-2 mx-auto sm:px-4">
      {router.query.ct ? (
        <VoucherList />
      ) : (
        <React.Fragment>
          <h2 className="text-xl font-black">Tukar Coin</h2>
          <div
            className={`${
              data && data?.length && "grid grid-cols-4"
            } gap-4 mt-4 place-items-center`}
          >
            {status === "pending" ? (
              [...Array(4)].map((_, i) => <WidgetIconCategoryLoading key={i} />)
            ) : data && data?.length > 0 ? (
              [categoryAll, ...data].map((item, idx) => (
                <WidgetIconCategory key={idx} data={item} />
              ))
            ) : (
              <AnimationComingSoonSection />
            )}
          </div>
        </React.Fragment>
      )}
    </div>
  );
};
