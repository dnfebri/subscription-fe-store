import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import {
  SectionAccountBank,
  SectionAccountProfile,
} from "@/components/section";
import { useUser } from "@/hooks/user";

export default function Account() {
  const { isMembership } = useUser();
  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="w-full max-w-lg p-4 mx-auto mb-10 rounded-lg shadow-lg lg:max-w-full">
          <SectionAccountProfile />
        </div>

        {isMembership && (
          <div className="w-full max-w-lg p-4 mx-auto rounded-lg shadow-lg lg:max-w-full">
            <SectionAccountBank />
          </div>
        )}
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
