import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import {
  SectionAccountSettingEditRef,
  SectionAccountSettingProfile,
} from "@/components/section";
import { useUser } from "@/hooks/user";

export default function SettingAcount() {
  const { isMembership } = useUser();
  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="space-y-4">
          <SectionAccountSettingProfile />
        </div>
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
