import React, { useEffect, useState } from "react";
import Slider, { Settings } from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Image as Img } from "@/components/utility";
import { URL_CDN } from "@/lib/config";

type TImageCropperProps = {
  imageURL: string;
  aspectRatio: number;
  positionX: 0 | 1;
  alt: string;
};
const ImageCropper = ({
  imageURL,
  aspectRatio,
  positionX,
  alt,
}: TImageCropperProps) => {
  const [croppedImage, setCroppedImage] = useState<any>(null);

  useEffect(() => {
    const cropImage = async () => {
      const inputImage = new Image();
      inputImage.crossOrigin = "Anonymous";
      inputImage.src = `${URL_CDN}/${imageURL}`;

      await new Promise(resolve => {
        inputImage.onload = resolve;
      });

      const inputWidth = inputImage.naturalWidth;
      const inputHeight = inputImage.naturalHeight;
      const inputImageAspectRatio = inputWidth / inputHeight;

      let outputWidth = inputWidth;
      let outputHeight = inputHeight;

      if (inputImageAspectRatio > aspectRatio) {
        outputWidth = inputHeight * aspectRatio;
      } else if (inputImageAspectRatio < aspectRatio) {
        outputHeight = inputWidth / aspectRatio;
      }

      const outputX = (outputWidth - inputWidth) * positionX;
      const outputY = (outputHeight - inputHeight) * 0.5;

      const outputImage = document.createElement("canvas");
      outputImage.width = outputWidth;
      outputImage.height = outputHeight;

      const ctx = outputImage.getContext("2d");
      ctx && ctx.drawImage(inputImage, outputX, outputY);

      setCroppedImage(outputImage);
    };

    cropImage();
  }, [imageURL, aspectRatio, positionX]);

  return (
    croppedImage && (
      <Img
        src={croppedImage.toDataURL()}
        alt={alt}
        className="object-cover object-center w-full h-full"
      />
    )
  );
};

export const BannerDetailVoucher = ({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) => {
  const settings: Settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="relative w-full">
      <Slider {...settings}>
        <div className="">
          <ImageCropper
            imageURL={src}
            alt={alt}
            aspectRatio={1 / 1}
            positionX={0}
          />
        </div>
        <div className="">
          <ImageCropper
            imageURL={src}
            alt={alt}
            aspectRatio={1 / 1}
            positionX={1}
          />
        </div>
      </Slider>
    </div>
  );
};
