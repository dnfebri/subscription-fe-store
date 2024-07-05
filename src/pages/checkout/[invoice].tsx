import { LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { IOrder } from "@/types/tOrder";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { SectiontInvoicePayment } from "@/components/section";
import { useQuery } from "@tanstack/react-query";

export default function CheckoutInvoice() {
  const router = useRouter();
  const [isOrder, setIsOrder] = useState<IOrder>();
  const invoice = router.query.invoice;

  const getOrderInvoice = async ({ queryKey }: any) => {
    const [_key, { invoice }] = queryKey;
    try {
      const response = await ApiAxios.get(`/order/${invoice}`);
      const data = response.data.data;
      if (data.payment.code === "BALANCE") {
        router.push(ROUTES.ACCOUNT_MY_ORDER);
        return;
      }
      return data;
    } catch (error: any) {
      console.log("Error getOrderInvoice", error);
      if (invoice) {
        router.push(ROUTES.ACCOUNT_MY_ORDER);
      }
    }
  };

  const { data, isLoading } = useQuery<IOrder | undefined>({
    queryKey: ["getOrderInvoice", { invoice: invoice as string }],
    queryFn: getOrderInvoice,
  });

  return (
    <LayoutV2 auth>
      <div className="min-h-[20rem]">
        {data ? (
          <SectiontInvoicePayment isOrder={data} />
        ) : (
          <div className="absolute top-0 bottom-0 left-0 right-0 grid items-center">
            <LoadingLoadData />
          </div>
        )}
      </div>
    </LayoutV2>
  );
}
