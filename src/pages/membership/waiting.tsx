import { Layout, LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { MembershipWaitingReview } from "@/components/section";
import { ROUTES } from "@/constant/routes";
import { useUser } from "@/hooks/user";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

export default function Waiting() {
  const { isStatusMembership } = useUser();
  const router = useRouter();
  useEffect(() => {
    if (isStatusMembership === "active") {
      router.push(ROUTES.MEMBERSHIP);
      return;
    }
    if (isStatusMembership === "rejected") {
      router.push(ROUTES.MEMBERSHIP_REGISTER);
      return;
    }
  }, [isStatusMembership, router]);

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <MembershipWaitingReview />
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
