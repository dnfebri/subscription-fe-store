import React, { useEffect, useState } from "react";
import { ButtonCategoryFilter } from "../button";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { TbCategory } from "react-icons/tb";

type TCategory = {
  id: number;
  name: string;
};

export const WidgetFilterCategories = () => {
  const [isCategory, setCategory] = useState<TCategory[]>([]);
  async function getBrand() {
    try {
      const response = await ApiAxios.get(ENDPOINT.filterComponent.category);
      const data = response.data.data;
      setCategory(data);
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
        <TbCategory size={20} />
        Kategori
      </h4>
      <div className="flex flex-col items-start gap-2 py-2 overflow-auto no-scrollbar">
        {isCategory.map(ct => (
          <ButtonCategoryFilter key={ct.id} data={ct} />
        ))}
      </div>
    </div>
  );
};
