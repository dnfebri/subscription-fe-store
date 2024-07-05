/* eslint-disable @next/next/no-img-element */
import { Layout, LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { MenuTabMembership, MenuTabButtonMembership } from "@/components/menu";
import {
  MembershipBannerHeader,
  MembershipBannerHeaderV2,
  MembershipFollower,
  MembershipItems,
  MembershipRewards,
} from "@/components/section";
import { MEMBERSHIP_REFERRAL, STATUS_MEMBERSHIP } from "@/constant/account";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { Capitalize, FormatNumber, MoneyFormat } from "@/helpers/common";
import { useAuth } from "@/hooks/auth";
import { useUser } from "@/hooks/user";
import { IMembershipReferral, IMembershipSummary } from "@/types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
const ChartOrgHierarchy = dynamic(
  () => import("@/components/d3Hierarchy").then(data => data.ChartOrgHierarchy),
  {
    ssr: false,
    suspense: false,
  },
);

export default function MembershipBackUp_index() {
  const router = useRouter();
  const { isName } = useAuth();
  const { isMembership, isStatusMembership } = useUser();
  const [isLoading, setIsLoading] = useState(true);
  const [isMembershipSummary, setIsMembershipSummary] =
    useState<IMembershipSummary>();

  const tab = [false, false, false, false];
  const [tabMenu, setTabMenu] = useState([true, false, false, false]);
  const getMembership = async () => {
    if (isMembership) {
      setIsLoading(false);
      return;
    }
    try {
      const response = await ApiAxios.get(`membership`);
      const data = response.data.data;
      if (!data) {
        router.push(ROUTES.ACCOUNT);
      }
      setIsLoading(false);
    } catch (error: any) {
      console.log("getMembership", error);
      setIsLoading(false);
    }
  };

  const getMembershipSummary = async () => {
    try {
      const response = await ApiAxios.get(`/membership/summary`);
      const data = response.data.data;
      setIsMembershipSummary(data);
    } catch (error: any) {
      console.log("getMembershipSummary", error);
    }
  };

  useEffect(() => {
    getMembership();
    getMembershipSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        {isLoading ? (
          <div className="grid items-center h-96">
            <LoadingLoadData />
          </div>
        ) : (
          <div className="p-4 mx-auto rounded-lg shadow-lg">
            <MembershipBannerHeaderV2 membershipSummary={isMembershipSummary} />
            <div className="overflow-hidden overflow-x-auto max-w-[85vw]">
              <div className="mx-auto border-b max-w-max">
                <MenuTabMembership
                  tabMenu={tabMenu}
                  setTabMenu={setTabMenu}
                  tab={tab}
                />
              </div>
              <div className="my-4">
                <MenuTabButtonMembership
                  membershipSummary={isMembershipSummary}
                  setTabButton={setTabMenu}
                  tabSelling={tab}
                />
              </div>
              <div className={`${!tabMenu[0] && "hidden"} min-w-max`}>
                <MembershipRewards />
              </div>
              <div className={`${!tabMenu[1] && "hidden"} min-w-max`}>
                <MembershipItems />
              </div>
              <div className={`${!tabMenu[2] && "hidden"} w-full`}>
                <MembershipFollower loadData={tabMenu[2]} />
              </div>
              <div className={`${!tabMenu[3] && "hidden"} w-full`}>
                <ChartOrgHierarchy />
              </div>
            </div>
          </div>
        )}
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
