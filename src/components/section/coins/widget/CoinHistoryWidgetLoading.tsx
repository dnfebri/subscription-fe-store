import { CardList } from "@/components/card";
import { DateFormatFull } from "@/helpers/common";
import React from "react";
import Skeleton from "react-loading-skeleton";

export const CoinHistoryWidgetLoading = () => {
  return (
    <CardList variant="flex" className="items-center justify-between">
      <div className="w-full max-w-[10rem]">
        <p className="text-lg">
          <Skeleton />
        </p>
        <p className="text-xs text-brand-muted">
          <Skeleton />
        </p>
      </div>
      <p className="w-20 text-right text-yellow">
        <Skeleton className="h-6" />
      </p>
    </CardList>
  );
};
