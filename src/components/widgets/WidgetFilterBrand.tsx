import React, { useEffect, useState } from "react";
import { ButtonBrand } from "../button";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { useRouter } from "next/router";
import { IconBbiz } from "../icons";

type TBrands = {
  id: number;
  name: string;
  url: string;
  logo: string;
};

export const WidgetFilterBrand = () => {
  const [isBrands, setBrands] = useState<TBrands[]>([]);
  async function getBrand() {
    try {
      const response = await ApiAxios.get(ENDPOINT.filterComponent.brand);
      const data = response.data.data;
      setBrands(data);
    } catch (error) {
      console.log("getBrand", error);
    }
  }
  useEffect(() => {
    getBrand();
  }, []);
  return (
    <div className="p-4 shadow bg-gray-200/80 xl:rounded-lg xl:mt-4">
      <h4 className="flex items-center gap-1 font-bold">
        <IconBbiz size={18} />
        Brand
      </h4>
      <div className="flex flex-col items-start gap-2 py-2 overflow-auto no-scrollbar">
        {isBrands.map(brand => (
          <ButtonBrand key={brand.id} data={brand} />
        ))}
      </div>
    </div>
  );
};
