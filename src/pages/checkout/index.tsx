import { IconBack } from "@/components/icons";
import { LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { CheckoutAside, CheckoutSection } from "@/components/section";
import { DELIVERY } from "@/constant/checkout";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useAuth } from "@/hooks/auth";
import { useLayout } from "@/hooks/layouts";
import { IAddress, IDelivery, IFieldError, IItemCart, IPayment } from "@/types";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

export const defaultFieldError = {
  deliveryType: false,
  delivery: false,
  payment: false,
};

export default function Checkout() {
  const router = useRouter();
  const { setIsError, setIsSuccess, setIsMessage } = useLayout();
  const { getMeCheck } = useAuth();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAddress, setIsAddress] = useState<IAddress[]>([]);
  const [isCarts, setIsCarts] = useState<IItemCart[]>([]);
  const [isExpeditions, setIsExpeditions] = useState<string[]>([]);
  const [isPayments, setIsPayments] = useState<IPayment[]>([]);
  const [isPaymentSelect, setIsPaymentSelect] = useState<IPayment>();
  const [isDelivery, setIsDelivery] = useState<IDelivery>();
  const [isInsurance, setIsInsurance] = useState<boolean>(true);
  const [isNote, setIsNote] = useState<string>("");
  const [fieldError, setFieldError] = useState<IFieldError>(defaultFieldError);
  const [isSummary, setIsSummary] = useState({
    amount: 0,
  });

  const htmlForModal = "openModalPickUpHere";

  const getCheckout = async () => {
    setIsLoading(true);
    setIsExpeditions([]);
    setIsPayments([]);
    try {
      const response = await ApiAxios.get(`/checkouts`);
      const data = response.data.data;

      if (data.address.length === 0) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Alamat masih kosong",
        });
        return router.push(ROUTES.ADDRESS_ADD);
      }
      if (data.carts.length === 0) {
        return router.push(ROUTES.PRODUCTS);
      }
      setIsAddress(data.address);
      setIsCarts(data.carts);
      setIsExpeditions(data.expeditions);
      setIsPayments(data.payments);
      setIsSummary(data.summary);
      setIsLoading(false);
    } catch (error: any) {
      console.log("getCheckout", error);
      setIsLoading(false);
    }
  };

  const handleBtnCheckout = async () => {
    const address = isAddress.find(item => item.is_default === true);
    if (!address || !isPaymentSelect || !isDelivery) {
      setFieldError({
        deliveryType: isDelivery ? false : true,
        delivery: isDelivery ? false : true,
        payment: isPaymentSelect ? false : true,
      });
      setIsError(true);
      setIsMessage("field undefined");
      return;
    }
    if (isDelivery.courier_hash === DELIVERY.manual && isNote === "") {
      setIsError(true);
      setIsMessage("Catatan Harus Diisi!");
      return;
    }
    setIsLoading(true);
    try {
      const formInput: {
        address_id: typeof address.id;
        payment_id: typeof isPaymentSelect.id;
        courier_hash: typeof isDelivery.courier_hash;
        use_insurance: typeof isDelivery.must_use_insurance;
        shipping_note?: typeof isNote;
      } = {
        address_id: address.id,
        payment_id: isPaymentSelect?.id,
        courier_hash: isDelivery.courier_hash,
        use_insurance: isDelivery?.must_use_insurance || isInsurance,
      };
      if (isDelivery.courier_hash === DELIVERY.manual) {
        formInput.shipping_note = isNote as string;
      }
      const response = await ApiAxios.post(`/checkouts`, formInput);
      const dataRes = response.data;
      if (isPaymentSelect?.id === 1) {
        // to check balance and update balce
        getMeCheck();
      }
      setIsSuccess(true);
      setIsMessage(dataRes.message);
      router.push(`${ROUTES.CHECKOUT}/${dataRes.data.invoice}`);
    } catch (error: any) {
      console.log("handleBtnCheckout", error);
      setIsError(true);
      setIsMessage(error.response.data.message);
      if (error.response.data.errors) {
        Swal.fire(
          error.response.data.errors[0].message,
          "Perikasa Kembali Titik Koordinat Anda Sesuai Alamat Utama Anda",
          "error",
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getCheckout();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <LayoutV2 auth>
      <div className="relative">
        {isLoading && (
          <div className="absolute top-0 bottom-0 left-0 right-0 grid items-center">
            <LoadingLoadData />
          </div>
        )}
        <div className="absolute left-0 -top-3">
          <button type="button" onClick={() => router.back()}>
            <IconBack>Kembali</IconBack>
          </button>
        </div>
        <div className="grid gap-6 pt-8 mx-auto xl:gap-8 lg:flex">
          <CheckoutSection
            address={isAddress}
            expeditions={isExpeditions}
            getCheckout={getCheckout}
            setIsDelivery={setIsDelivery}
            isInsurance={isInsurance}
            setIsInsurance={setIsInsurance}
            payments={isPayments}
            isDelivery={isDelivery}
            setIsPaymentSelect={setIsPaymentSelect}
            setIsLoading={setIsLoading}
            fieldError={fieldError}
            isNote={isNote}
            setIsNote={setIsNote}
            htmlForModal={htmlForModal}
          />
          <CheckoutAside
            data={isCarts}
            isLoading={isLoading}
            amount={isSummary.amount}
            delivery={isDelivery}
            isInsurance={isInsurance}
            handleBtn={handleBtnCheckout}
            isPaymentSelect={isPaymentSelect}
          />
        </div>
      </div>
    </LayoutV2>
  );
}
