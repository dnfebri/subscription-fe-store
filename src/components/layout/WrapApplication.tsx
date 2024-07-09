import React, { startTransition, Suspense, useEffect, useState } from "react";
import { AnimationMaintenance } from "../animation";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { useLanding } from "@/hooks/landing";
import { useLayout } from "@/hooks/layouts";

export const WrapApplication = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { setIsError, setIsMessage } = useLayout();
  const { setLanding } = useLanding();
  const [isActiceStore, setIsActiceStore] = useState<boolean>(true);
  const getIsActiveStore = async () => {
    try {
      const response = await ApiAxios.get(ENDPOINT.activeStore);
      startTransition(() => {
        setIsActiceStore(response.data.data.is_active);
        setLanding(response.data.data);
      });
    } catch (error) {
      console.log(error);
      setIsError(true);
      setIsMessage("Store Error");
    }
  };

  useEffect(() => {
    getIsActiveStore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isActiceStore === false) {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <AnimationMaintenance />
      </Suspense>
    );
  }
  return <React.Fragment>{children}</React.Fragment>;
};
