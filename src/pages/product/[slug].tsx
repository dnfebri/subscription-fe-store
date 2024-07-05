import { ButtonBlack } from "@/components/button";
import { IconBack } from "@/components/icons";
import { LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import {
  ProductDetailDescription,
  ProductDetailImage,
  ProductDetailRelated,
} from "@/components/product";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { IProductDetailDescription } from "@/types";
import { setCookie } from "cookies-next";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

export default function ProductDetail() {
  const router = useRouter();
  const refQuery = router.query.referral;
  const { slug } = router.query;
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isProductNotFound, setIsProductNotFound] = useState<boolean>(false);
  const [isProduct, setisProduct] = useState<
    IProductDetailDescription | undefined
  >();
  const [isProductRelated, setisProductRelated] = useState<
    IProductDetailDescription[]
  >([]);

  const getProductById = async () => {
    setIsLoading(true);
    try {
      const response = await ApiAxios.get(`/products/${slug}`);
      const data: IProductDetailDescription = await response.data.data;
      setisProduct(data);
      getProductRelated(data.sub_category.id);
      setIsLoading(false);
    } catch (error: any) {
      console.log("getProductById", error);
      setIsProductNotFound(true);
      setIsLoading(false);
    }
  };
  const getProductRelated = async (id: number) => {
    try {
      const response = await ApiAxios.get(`/products?sct=${id}`);
      const data = await response.data.data;
      setisProductRelated(data);
    } catch (error: any) {
      console.log("getProductRelated", error);
    }
  };

  useEffect(() => {
    if (slug) {
      getProductById();
    }
    if (refQuery && typeof refQuery === "string") {
      setCookie("_ref_code", refQuery, { maxAge: 60 * 60 * 24 * 7 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refQuery, slug]);

  return (
    <LayoutV2>
      {isProduct && (
        <Head>
          <title>
            {isProduct.meta_title ?? isProduct.name} | Magnercare Indonesia |
            Produk Perawatan Kendaraan No 1 di Indonesia
          </title>
        </Head>
      )}
      <div className="relative">
        <div className="absolute left-0 -top-3">
          <button type="button" onClick={() => router.back()}>
            <IconBack />
          </button>
        </div>
        {!isLoading ? (
          isProductNotFound ? (
            <div className="grid py-4 mt-2 place-items-center h-96">
              <div className="space-y-4 text-center">
                <p className="text-2xl font-black">Barang tidak di temukan</p>
                <ButtonBlack
                  onClick={() => {
                    router.push(ROUTES.PRODUCTS);
                    // router.reload();
                  }}
                >
                  Tampilkan Product
                </ButtonBlack>
              </div>
            </div>
          ) : (
            <div className="max-w-6xl gap-6 pt-8 mx-auto md:flex lg:grid">
              <div className="w-full mx-auto lg:grid lg:grid-cols-2 lg:gap-8">
                {isProduct && <ProductDetailImage imgs={isProduct} />}
                <ProductDetailDescription
                  data={isProduct}
                  getProductById={getProductById}
                />
              </div>
              <ProductDetailRelated
                data={isProductRelated}
                getProductById={getProductById}
              />
            </div>
          )
        ) : (
          <LoadingLoadData />
        )}
      </div>
    </LayoutV2>
  );
}
