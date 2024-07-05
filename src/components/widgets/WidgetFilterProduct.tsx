import React, { ChangeEvent, FormEvent, useState } from "react";
import { AiOutlineDown } from "react-icons/ai";
import { TInputForm } from "../input";
import { ApiAxios } from "@/helpers/axios";
import { IPagination, IProducts } from "@/types";
import { ButtonBlack, ButtonBrand } from "../button";
import { useRouter } from "next/router";
import { ROUTES } from "@/constant/routes";
import { useProduct } from "@/hooks/hookProduct";
import { WidgetFilterBrand } from "./WidgetFilterBrand";
import { IoCaretDown, IoPricetagsOutline } from "react-icons/io5";
import { WidgetFilterCategories } from "./WidgetFilterCategories";

interface IWidgetFilterProductProps {
  inputs: TInputForm;
  setInputs: (props: TInputForm) => void;
  handleChange: (props: ChangeEvent<HTMLInputElement>) => void;
  setisProducts: (props: IProducts[]) => void;
  setisPagination: (props: IPagination) => void;
  isLimit: string;
  // setIsPage: (props: string) => void;
}

export const WidgetFilterProduct = ({
  inputs,
  setInputs,
  handleChange,
  setisProducts,
  setisPagination,
  isLimit,
}: IWidgetFilterProductProps) => {
  const router = useRouter();
  const { setKeySearch } = useProduct();
  const { pmin, pmax, ...rest } = router.query;
  const resetFilter = async () => {
    if (router.query.search) {
      router.push(ROUTES.PRODUCTS);
      return;
    }
    try {
      router.replace(ROUTES.PRODUCTS);
      const response = await ApiAxios.get(
        `/products?page=${"1"}&limit=${isLimit}`,
      );
      const data = await response.data;
      setisProducts(data.data);
      setisPagination(data.metadata);
    } catch (error: any) {
      console.log("resetFilter", error);
    }
  };

  function handleGetFilterPrice(e: FormEvent) {
    e.preventDefault();
    let ctAll = "";
    let filterPrice: string[] = [];
    if (rest) {
      ctAll =
        "&" +
        Object.keys(rest).map(
          key => `${key}=${encodeURIComponent(rest[key] as string)}`,
        );
    }
    if (inputs.pmin) filterPrice.push(`pmin=${inputs.pmin}`);
    if (inputs.pmax) filterPrice.push(`pmax=${inputs.pmax}`);
    router.push(
      `${ROUTES.PRODUCTS}?${
        filterPrice.length > 1 ? filterPrice.join("&") : filterPrice.join("")
      }${ctAll.length > 1 ? ctAll : ""}`,
    );
  }
  const handleResetFilter = () => {
    setInputs({});
    resetFilter();
    setKeySearch("");
  };
  return (
    <div className="relative grid py-4 pt-4 sm:grid-cols-2 xl:grid-cols-1">
      <div>
        <div className="flex justify-between p-2 font-semibold max-w-[17rem]">
          <p className="hidden xl:block">Filter</p>
          <div className="flex items-center gap-2">
            <p className="px-2 rounded-lg cursor-pointer xl:hidden hover:shadow">
              Filter
            </p>
          </div>
          <button className="text-red-500" onClick={handleResetFilter}>
            Reset
          </button>
        </div>
        <div
          className={`mt-2 xl:static px-4 xl:py-4 rounded-lg drop-shadow-md w-full bg-white dark:bg-dark dark:shadow-zinc-800 overflow-hidden h-0 xl:h-fit flex flex-col gap-3`}
        >
          {/* <div className="flex items-center justify-between font-bold">
              <h4>Kategory</h4>
              <i>
                <AiOutlineDown />
              </i>
            </div>
            <div className="p-2 ml-2 space-y-2">
              <p>Perawatan Motor</p>
              <p>Perawatan Mobil</p>
              <p>Perawatan Rumah</p>
              <p>Perawatan Furniture</p>
            </div> */}
          <div className="p-2 rounded-lg shadow bg-gray-200/80">
            <div className="flex items-center justify-between font-bold">
              <div className="flex items-center gap-2 pl-2 font-bold">
                <IoPricetagsOutline size={20} />
                <h4>Harga</h4>
              </div>
              <i>
                <IoCaretDown />
              </i>
            </div>
            <form onSubmit={handleGetFilterPrice}>
              <div className="mt-2 space-y-4">
                <div className="w-full form-control">
                  <label className="input-group input-group-sm">
                    <span>RP</span>
                    <input
                      type="text"
                      name="pmin"
                      value={inputs.pmin || ""}
                      onChange={handleChange}
                      placeholder="Minimal"
                      className="w-full input input-bordered input-sm focus:outline-none"
                    />
                  </label>
                </div>
                <div className="form-control">
                  <label className="input-group input-group-sm">
                    <span>RP</span>
                    <input
                      type="text"
                      name="pmax"
                      value={inputs.pmax || ""}
                      onChange={handleChange}
                      placeholder="Maksimal"
                      className="w-full input input-bordered input-sm focus:outline-none"
                    />
                  </label>
                </div>
                <ButtonBlack type="submit" className="w-full">
                  Filter harga
                </ButtonBlack>
              </div>
            </form>
          </div>
          <WidgetFilterCategories />
          <WidgetFilterBrand />
        </div>
      </div>
    </div>
  );
};
