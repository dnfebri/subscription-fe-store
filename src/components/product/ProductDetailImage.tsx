import React, { useState } from "react";
import { PRODUCT_PATH_CDN, URL_CDN } from "@/lib/config";
import { NO_IMAGE } from "@/constant/common";
import Image from "next/image";
import { IProductDetailDescription } from "@/types";

interface IProductDetailImageProps {
  imgs: IProductDetailDescription;
}
export const ProductDetailImage = ({ imgs }: IProductDetailImageProps) => {
  const [isImgSelect, setIsImgSelect] = useState(0);
  return (
    <div className="w-full px-2 mx-auto xl:max-w-xl lg:ms-auto lg:mx-0">
      <div className="p-2 mx-auto border relative rounded-lg sm:h-[25rem] h-80">
        <Image
          src={
            imgs && imgs.imgs.length !== 0
              ? URL_CDN + "/" + imgs.imgs[isImgSelect]
              : URL_CDN + NO_IMAGE
          }
          alt={imgs.name}
          placeholder="empty" // "empty" | "blur" | "data:image/..."
          fill
          sizes="(max-width: 768px) 100vw"
          style={{
            objectFit: "contain",
          }}
        />
      </div>
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-2 my-3 min-w-max">
          {imgs.imgs.map((item, idx) => (
            <button
              onClick={() => setIsImgSelect(idx)}
              key={idx}
              className="relative p-2 border rounded-lg w-28 aspect-square"
            >
              <Image
                src={
                  process.env.NEXT_PUBLIC_URL_CDN +
                  PRODUCT_PATH_CDN.thumbnail +
                  item.split("/").pop()
                }
                alt={imgs.name}
                fill
                sizes="(max-width: 768px) 100vw"
                style={{
                  objectFit: "contain",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
