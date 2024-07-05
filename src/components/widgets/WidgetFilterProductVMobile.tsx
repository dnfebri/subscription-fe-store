import { useLayout } from "@/hooks/layouts";
import React, { ChangeEvent, FormEvent } from "react";
import { AiOutlineDown } from "react-icons/ai";
import { TInputForm } from "../input";
import { IPagination, IProducts } from "@/types";
import { ButtonBlack } from "../button";
import { IoCaretDown } from "react-icons/io5";
import { useRouter } from "next/router";
import { ROUTES } from "@/constant/routes";
import { MdOutlineDiscount } from "react-icons/md";
import { WidgetFilterBrand } from "./WidgetFilterBrand";
import { ApiAxios } from "@/helpers/axios";
import { useProduct } from "@/hooks/hookProduct";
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

export const WidgetFilterProductVMobile = ({
  inputs,
  setInputs,
  handleChange,
  setisProducts,
  setisPagination,
  isLimit,
}: IWidgetFilterProductProps) => {
  const { isShowFilter, setIsShowFilter } = useLayout();
  const { setKeySearch } = useProduct();
  const router = useRouter();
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

  function getProductFilterPrice() {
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

  function submitFilter() {
    if (inputs.pmin || inputs.pmax) {
      getProductFilterPrice();
    }
    setIsShowFilter(false);
  }

  const handleResetFilter = () => {
    setInputs({});
    resetFilter();
    setKeySearch("");
    setIsShowFilter(false);
  };
  return (
    <div
      className={`fixed top-0 ${
        isShowFilter ? "right-0" : "-right-full"
      } z-20 w-full h-full max-w-xs max-h-screen bg-white transition-all duration-300`}
    >
      <div className="flex justify-end p-2 px-4 font-semibold">
        <button className="text-red-500" onClick={handleResetFilter}>
          Reset
        </button>
      </div>
      <div className="flex flex-col max-h-screen gap-4 p-2 pb-20 overflow-auto no-scrollbar">
        <div className="py-2 bg-gray-100 rounded">
          <div className="p-2 space-y-4">
            <div className="flex items-center justify-between font-bold">
              <span className="flex items-center gap-1">
                <MdOutlineDiscount size={20} />
                <h4> Harga</h4>
              </span>
              <i>
                <IoCaretDown />
              </i>
            </div>
            <div className="w-full form-control">
              <label className="input-group input-group-sm">
                <span>RP</span>
                <input
                  type="text"
                  name="pmin"
                  value={inputs.pmin || ""}
                  onChange={handleChange}
                  placeholder="Minimum"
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
                  placeholder="Maxsimal"
                  className="w-full input input-bordered input-sm focus:outline-none"
                />
              </label>
            </div>
            {/* <ButtonBlack type="submit" className="w-full">
                Filter harga
              </ButtonBlack> */}
          </div>
        </div>
        <WidgetFilterCategories />
        <WidgetFilterBrand />
      </div>
      <div className="absolute bottom-0 flex w-full p-2 bg-white">
        <button
          className="w-full p-2 border rounded-lg"
          onClick={() => setIsShowFilter(!isShowFilter)}
        >
          Close
        </button>
        <button
          className="w-full p-2 border rounded-lg bg-brand"
          onClick={submitFilter}
        >
          Terapkan
        </button>
      </div>
    </div>
  );
};
