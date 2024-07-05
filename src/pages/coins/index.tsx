import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { SectionCoin } from "@/components/section/coins";
import React, { useState } from "react";

const Coins = () => {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="pb-4 mx-auto mb-6 overflow-hidden rounded-lg shadow-lg">
          {isLoading ? (
            <div className="grid items-center h-96">
              <LoadingLoadData />
            </div>
          ) : (
            <SectionCoin />
          )}
        </div>
      </LayoutDashboardV2>
    </LayoutV2>
  );
};

export default Coins;
