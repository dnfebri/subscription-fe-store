import { ROUTES } from "@/constant/routes";
import { URL_CDN } from "@/lib/config";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";

type TButtonBrand = {
  active?: boolean;
  data: {
    id: number;
    name: string;
    url: string;
    logo: string;
  };
};

export const ButtonBrand = ({ active, data }: TButtonBrand) => {
  const router = useRouter();
  const { brand, ...rest } = router.query;
  function grtProductByBrand(id: number) {
    let ctAll = "";
    if (rest) {
      ctAll =
        "&" +
        Object.keys(rest).map(
          key => `${key}=${encodeURIComponent(rest[key] as string)}`,
        );
    }
    router.push(
      `${ROUTES.PRODUCTS}?brand=${id}${ctAll.length > 1 ? ctAll : ""}`,
    );
  }
  return (
    <button
      onClick={() => grtProductByBrand(data.id)}
      className={`px-2 hover:text-brand flex items-center gap-2 py-1 w-full ${
        active || (brand === data.id.toString() && "bg-white rounded-full")
      }`}
    >
      <Image
        src={`${URL_CDN}/${data.logo}`}
        alt={data.name}
        width={20}
        height={20}
      />
      <p>{data.name.toUpperCase()}</p>
    </button>
  );
};
