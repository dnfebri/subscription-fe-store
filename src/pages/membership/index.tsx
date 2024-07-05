import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { MenuTabMembership, MenuTabButtonMembership } from "@/components/menu";
import { ModalNotificationUpdateFeature } from "@/components/modal";
import {
  MembershipBannerHeaderV2,
  MembershipCommissionSummary,
  MembershipFollower,
  MembershipLeaderboard,
  MembershipSales,
  MembershipTransactionMember,
} from "@/components/section";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useLayout } from "@/hooks/layouts";
import { useUser } from "@/hooks/user";
import { IMembershipSummary } from "@/types";
import { getCookie, setCookie } from "cookies-next";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
const ChartOrgHierarchy = dynamic(
  () => import("@/components/d3Hierarchy").then(data => data.ChartOrgHierarchy),
  {
    ssr: false,
    suspense: false,
  },
);

export default function Membership() {
  const htmlFor = "notivicationUpdate";
  const { setIsModalNotif } = useLayout();
  const router = useRouter();
  const { isMembership, isStatusMembership } = useUser();
  const [isLoading, setIsLoading] = useState(true);
  const [isMembershipSummary, setIsMembershipSummary] =
    useState<IMembershipSummary>();

  const tab = [false, false, false];
  const tabSelling = [false, false, false, false];
  const [tabMenu, setTabMenu] = useState([true, false, false]);
  const [isButtonSelling, setIsButtonSelling] = useState([true, true, false]);
  const [selectMenuMembership, setSelectMenuMembership] = useState([
    true,
    false,
  ]);
  const [isMessageUpdate, setIsMessageUpdate] = useState<{
    name: string;
    messages: string;
  }>();

  const labelModalRef = useRef<HTMLLabelElement | null>(null);

  const getMembership = async () => {
    if (isMembership) {
      setIsLoading(false);
      return;
    }
    try {
      const response = await ApiAxios.get(`membership`);
      const data = response.data.data;
      if (!data) {
        router.push(ROUTES.MEMBERSHIP_REGISTER);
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

  const showNotif = (name: string) => {
    const checkNotif = getCookie("_notifUpdate");
    if (!checkNotif) {
      setCookie(
        "_notifUpdate",
        {
          key: name.toLowerCase().replaceAll(" ", "_"),
          isRead: false,
        },
        { maxAge: 60 * 60 * 24 * 7 },
      );
    } else {
      const store: { key: string; isRead: boolean } = JSON.parse(
        checkNotif as string,
      );
      if (store.key != name.toLowerCase().replaceAll(" ", "_")) {
        setCookie(
          "_notifUpdate",
          {
            key: name.toLowerCase().replaceAll(" ", "_"),
            isRead: false,
          },
          { maxAge: 60 * 60 * 24 * 7 },
        );
      }
    }
    if (JSON.parse(checkNotif as string).isRead) return;
    setTimeout(() => {
      setIsModalNotif(true);
    }, 1000);
  };

  const getUpdateFeature = async () => {
    try {
      const response = await ApiAxios.get("/update-features/current");
      const data = response.data;
      setIsMessageUpdate(data);
      showNotif(data.name);
    } catch (error) {
      console.log("getUpdateFeature", error);
    }
  };

  useEffect(() => {
    getMembership();
    getMembershipSummary();
    getUpdateFeature();
    if (isStatusMembership === "review" || isStatusMembership === "rejected") {
      router.push(ROUTES.MEMBERSHIP_REGISTER);
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, labelModalRef]);

  const sectionSelling = [
    { component: <MembershipSales /> },
    { component: <MembershipTransactionMember /> },
  ];

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        {isLoading ? (
          <div className="grid items-center h-96">
            <LoadingLoadData />
          </div>
        ) : (
          <div className="py-4 mx-auto rounded-lg shadow-lg sm:px-4">
            <MembershipBannerHeaderV2 membershipSummary={isMembershipSummary} />
            <div>
              <div className="items-center mt-6 xs:flex">
                <div className="mx-auto border-b max-w-max">
                  <MenuTabMembership
                    tabMenu={tabMenu}
                    setTabMenu={setTabMenu}
                    tab={tab}
                  />
                </div>
                <div className={`${!tabMenu[1] && "hidden"} mt-2 xs:mt-0`}>
                  <select
                    className="w-full max-w-xs select select-bordered select-sm"
                    onChange={e =>
                      setSelectMenuMembership(() => {
                        const arr = [false, false, false];
                        arr[parseInt(e.target.value)] = true;
                        return arr;
                      })
                    }
                  >
                    <option value={0}>Member</option>
                    <option value={1}>Affiliate</option>
                  </select>
                </div>
              </div>

              {/* Penjualan */}
              <div className={`${!tabMenu[0] && "hidden"}`}>
                <MenuTabButtonMembership
                  membershipSummary={isMembershipSummary}
                  setTabButton={setIsButtonSelling}
                  tabSelling={tabSelling}
                />
                <div className="overflow-hidden overflow-x-auto">
                  {isButtonSelling[2] && <MembershipCommissionSummary />}
                  {sectionSelling.map((item, idx) => (
                    <div
                      key={idx}
                      className={`min-w-max ${
                        isButtonSelling[idx] ? "block" : "hidden"
                      }`}
                    >
                      {item.component}
                    </div>
                  ))}
                </div>
              </div>

              {/* Afiliate */}
              <div className={`${!tabMenu[1] && "hidden"} w-full`}>
                <div className={`${!selectMenuMembership[0] && "hidden"}`}>
                  <MembershipFollower loadData={tabMenu[1]} />
                </div>
                <div className={`${!selectMenuMembership[1] && "hidden"}`}>
                  {selectMenuMembership[1] ? <ChartOrgHierarchy /> : null}
                </div>
              </div>

              {/* Leaderboard */}
              <div className={`${!tabMenu[2] && "hidden"}`}>
                <div className="overflow-hidden overflow-x-auto">
                  <MembershipLeaderboard loadData={tabMenu[2]} />
                </div>
              </div>
            </div>
          </div>
        )}
        <label htmlFor={htmlFor} className="hidden" ref={labelModalRef} />
        {isMessageUpdate && (
          <ModalNotificationUpdateFeature
            htmlFor={htmlFor}
            data={isMessageUpdate}
          />
        )}
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
