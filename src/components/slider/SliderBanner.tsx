import React, { useRef } from "react";
import { ISliderBanner } from "@/types/tSliderBanner";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import Slider, { Settings } from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import Image from "next/image";
import { URL_CDN } from "@/lib/config";

type TImagesProps = {
  original: string;
  thumbnail: string;
};

interface ISliderBannerProps {
  data: ISliderBanner[];
}

export const SliderBanner = (props: ISliderBannerProps) => {
  const { data } = props;
  const customSlider = useRef<Slider | null>(null);
  // const images = useMemo(() => {
  //   let img: TImagesProps[] = [];
  //   data.map((row, idx) => {
  //     img.push({
  //       original: process.env.NEXT_PUBLIC_URL_CDN + "/" + row.img,
  //       thumbnail: process.env.NEXT_PUBLIC_URL_CDN + "/" + row.img,
  //     });
  //   });
  //   return img;
  // }, [data]);
  const sliderPrev = () => {
    customSlider.current?.slickPrev();
  };
  const sliderNext = () => {
    customSlider.current?.slickNext();
  };

  const settings: Settings = {
    dots: true,
    autoplay: true,
    autoplaySpeed: 10000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="relative">
      <Slider {...settings} ref={customSlider}>
        {data.map((row, idx) => (
          <div key={idx} className="">
            {row.link !== "" ? (
              <Link href={row.link} target="">
                <div className="relative w-full h-full aspect-[2/1]">
                  <Image
                    fill
                    alt={row.name}
                    src={URL_CDN + "/" + row.img}
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </div>
              </Link>
            ) : (
              <div className="relative w-full h-full aspect-[2/1]">
                <Image
                  fill
                  alt={row.name}
                  src={URL_CDN + "/" + row.img}
                  style={{
                    objectFit: "contain",
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </Slider>
      {/* <button
        onClick={sliderPrev}
        className="absolute top-0 bottom-0 left-0 p-1 my-auto text-2xl rounded-full outline-1 outline bg-black/20 hover:bg-black/50 group max-h-max"
      >
        <BsChevronCompactLeft className="text-white transition-all duration-300 group-hover:scale-125 group-hover:opacity-100 opacity-70" />
      </button>
      <button
        onClick={sliderNext}
        className="absolute top-0 bottom-0 right-0 p-1 my-auto text-2xl rounded-full outline-1 outline bg-black/20 hover:bg-black/50 group max-h-max"
      >
        <BsChevronCompactRight className="text-white transition-all duration-300 group-hover:scale-125 group-hover:opacity-100 opacity-70" />
      </button> */}
    </div>
  );
};
