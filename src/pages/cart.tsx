import { IconBack } from "@/components/icons";
import { LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { CartAside, CartSection } from "@/components/section";
import { ApiAxios } from "@/helpers/axios";
import { IItemCart } from "@/types";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

export default function Cart() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isItemCart, setIsItemCart] = useState<IItemCart[]>([]);
  const getItemsCart = async () => {
    setIsLoading(true);
    try {
      const response = await ApiAxios.get(`/carts`);
      const data = response.data.data;
      setIsItemCart(data);
      setIsLoading(false);
    } catch (error: any) {
      console.log(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getItemsCart();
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
          <CartSection data={isItemCart} getItemsCart={getItemsCart} />

          <CartAside data={isItemCart} />
        </div>
      </div>
    </LayoutV2>
  );
}
