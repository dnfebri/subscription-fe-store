import { ROUTES } from "@/constant/routes";
import { URL_CDN } from "@/lib/config";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";
import { FaCaretRight } from "react-icons/fa";

type TButtonBrand = {
  active?: boolean;
  data: {
    id: number;
    name: string;
  };
};

export const ButtonCategoryFilter = ({ active, data }: TButtonBrand) => {
  const router = useRouter();
  const { ct, ...rest } = router.query;
  function grtProductByBrand(id: number) {
    let ctAll = "";
    if (rest) {
      ctAll =
        "&" +
        Object.keys(rest).map(
          key => `${key}=${encodeURIComponent(rest[key] as string)}`,
        );
    }
    router.push(`${ROUTES.PRODUCTS}?ct=${id}${ctAll.length > 1 ? ctAll : ""}`);
  }
  return (
    <button
      onClick={() => grtProductByBrand(data.id)}
      className={`px-2 hover:text-brand flex items-center gap-2 py-1 w-full ${
        active || (ct === data.id.toString() && "bg-white rounded-full")
      }`}
    >
      <FaCaretRight />
      <p>{data.name.toUpperCase()}</p>
    </button>
  );
};
