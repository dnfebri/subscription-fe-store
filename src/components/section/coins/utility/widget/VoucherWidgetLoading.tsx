import React from "react";
import Skeleton from "react-loading-skeleton";

export const VoucherWidgetLoading = () => {
  return (
    <div
      className={`aspect-[5/3] rounded-lg w-full sm:max-w-[18rem] relative overflow-hidden bg-cover bg-center mb-4 transition-all duration-300`}
    >
      <Skeleton className="h-full" />
      <div className="absolute right-0 flex gap-2 px-2 py-1 rounded-l-lg bg-white/70 sm:min-w-[5rem] justify-end top-3 z-10">
        <Skeleton />
        <p className="w-full font-bold">
          <Skeleton />
        </p>
      </div>
      <div className="text-[10px]/[10px] z-10 sm:text-xs gap-4 absolute bottom-0 left-0 right-0 p-2 min-h-[3rem] bg-white/70 rounded-t-xl flex items-center justify-between">
        <p className="min-h-[1rem] w-full">
          <Skeleton count={2} />
        </p>
        <div className="w-16 text-center">
          <p className="w-full">
            <Skeleton />
          </p>
          <p>
            <Skeleton />
          </p>
        </div>
      </div>
    </div>
  );
};
