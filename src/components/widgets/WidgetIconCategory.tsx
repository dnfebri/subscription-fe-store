import { ROUTES } from "@/constant/routes";
import Image, { StaticImageData } from "next/image";
import { useRouter } from "next/router";
import React from "react";

export type TWidgetIconCategoryProps = {
  name: string;
  slug: string;
  icon: string | StaticImageData;
};

export const WidgetIconCategory = (props: {
  data: TWidgetIconCategoryProps;
}) => {
  const { name, icon, slug } = props.data;
  const router = useRouter();

  const urlReplace = () => {
    router.query.ct = slug;
    router.push(
      {
        pathname: ROUTES.COINS,
        query: { ...router.query },
      },
      undefined,
      { shallow: true },
    );
  };

  return (
    <button onClick={urlReplace}>
      <div className="flex flex-col items-center max-w-max">
        <div className="border relative rounded-xl h-12 grid place-items-center p-1 aspect-[1/1]">
          <Image
            src={
              typeof icon === "string"
                ? process.env.NEXT_PUBLIC_URL_CDN + "/" + icon
                : icon
            }
            alt={name}
            className="mx-auto"
            fill
            style={{
              objectFit: "contain",
            }}
          />
        </div>
        <p className="text-brand-muted">{name}</p>
      </div>
    </button>
  );
};
