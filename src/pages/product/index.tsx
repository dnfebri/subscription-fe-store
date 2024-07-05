import { ButtonBlack } from "@/components/button";
import { TInputForm } from "@/components/input";
import { LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { Pagination } from "@/components/pagination";
import { ProductWidget, ProductWidgetLoading } from "@/components/product";
import {
  WidgetFilterProduct,
  WidgetFilterProductVMobile,
} from "@/components/widgets";
import { ENDPOINT } from "@/constant/api.endpoint";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useProduct } from "@/hooks/hookProduct";
import { useLayout } from "@/hooks/layouts";
import saveSearchResults from "@/lib/saveSearch";
import { IPagination, IProducts } from "@/types";
import { setCookie } from "cookies-next";
import { t } from "i18next";
import { useRouter } from "next/router";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { BiSearch } from "react-icons/bi";

export default function Product() {
  const router = useRouter();
  const divParentProductRef: React.MutableRefObject<HTMLInputElement | null> =
    useRef(null);
  const { setIsModalSearch } = useLayout();
  const { isKeySearch } = useProduct();
  const [isProducts, setisProducts] = useState<IProducts[]>([]);
  const [isPagination, setisPagination] = useState<IPagination>();
  const [inputs, setInputs] = useState<TInputForm>({});
  const [isLoading, setIsLoading] = useState(false);
  // const [isPage, setIsPage] = useState("1");
  const [isLimit, setIsLimit] = useState("15");
  const refQuery = router.query.referral;

  const scrollViewTop = () => {
    if (divParentProductRef.current) {
      divParentProductRef.current.scrollIntoView({ behavior: "smooth" });
      divParentProductRef.current.focus();
    }
  };

  let search = router.query.search ? `&search=${router.query.search}` : "";
  let pg = router.query.pg ? `${router.query.pg}` : "1";
  let brand = router.query.brand ? `&brand=${router.query.brand}` : "";
  let p_min = router.query.pmin ? `&pmin=${router.query.pmin}` : "";
  let p_max = router.query.pmax ? `&pmax=${router.query.pmax}` : "";
  const { ct, sct, ssct } = router.query;
  const getProducts = async (page: string = pg) => {
    let allCt = "";
    if (ct) {
      allCt = `&category_id=${ct}`;
    }
    if (sct) {
      allCt = `&sub_category_id=${sct}`;
    }
    if (ssct) {
      allCt = `&sub_sub_category_id=${ssct}`;
    }

    setIsLoading(true);
    const fillPrice = `${p_min}${p_max}`;
    try {
      const response = await ApiAxios.get(
        `${ENDPOINT.products.DEFAULT}?page=${page}&limit=${isLimit}${search}${allCt}${fillPrice}${brand}`,
      );
      const data = await response.data;
      setisProducts(data.data);
      setisPagination(data.metadata);
      if (search !== "") {
        saveSearchResults(data.data);
      }
    } catch (error: any) {
      console.log("getProducts", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (refQuery && typeof refQuery === "string") {
      setCookie("_ref_code", refQuery, { maxAge: 60 * 60 * 24 * 7 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refQuery]);
  useEffect(() => {
    if (search !== "") {
      getProducts(pg);
      return;
    }
    if (pg) {
      getProducts(pg);
    } else {
      getProducts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, pg, brand, p_min, p_max, ct]);

  const getIsPage = (cur: string) => {
    setIsLoading(true);
    scrollViewTop();
    // getProducts(cur);
    router.push({ query: { ...router.query, pg: cur } });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setInputs(values => ({ ...values, [name]: value }));
  };

  return (
    <LayoutV2>
      <div className="xl:hidden">
        <WidgetFilterProductVMobile
          isLimit={isLimit}
          setisProducts={setisProducts}
          setisPagination={setisPagination}
          setInputs={setInputs}
          inputs={inputs}
          handleChange={handleChange}
        />
      </div>
      <div
        className="relative flex items-start gap-4"
        ref={divParentProductRef}
      >
        <button
          className="absolute left-0 right-0 max-w-sm mx-auto -top-7 xl:hidden"
          onClick={() => {
            setIsModalSearch(true);
          }}
        >
          <div className="flex items-center w-full gap-2 transition-all duration-300 sm:opacity-100 input-bordered input input-sm">
            <i className="text-xl transition-all duration-300 hover:text-3xl">
              <BiSearch />
            </i>
            <p>{isKeySearch || "Cari barang"}</p>
          </div>
        </button>
        <div className="hidden xl:block w-full max-w-[16rem] mt-2">
          <WidgetFilterProduct
            isLimit={isLimit}
            setisProducts={setisProducts}
            setisPagination={setisPagination}
            setInputs={setInputs}
            inputs={inputs}
            handleChange={handleChange}
          />
        </div>
        <div className="relative w-full">
          {isLoading && (
            <div className="absolute top-0 bottom-0 left-0 right-0 z-10 grid w-full place-items-center">
              {/* <LoadingLoadData /> */}
            </div>
          )}
          <div className="">
            <div className="items-center justify-between px-2 pt-4 xl:px-4 sm:flex">
              <p className="text-sm xl:text-base">
                Menampilkan{" "}
                <span className="font-extrabold">
                  {isProducts.length} dari Total {isPagination?.total}
                </span>{" "}
                untuk pencarian{" "}
                <span className="font-extrabold">Perawatan Motor</span>
              </p>
            </div>
          </div>

          {router.query.search && isProducts.length === 0 ? (
            <div className="grid py-4 mt-2 place-items-center h-96">
              <div className="space-y-4 text-center">
                <p className="text-2xl font-black">Barang Tidak Di Temukan</p>
                <ButtonBlack
                  onClick={() => {
                    search = "";
                    getProducts();
                    router.push(ROUTES.PRODUCTS);
                    // router.reload();
                  }}
                >
                  Tampilkan Product
                </ButtonBlack>
              </div>
            </div>
          ) : (
            <div className="py-4 mt-2">
              <div className="grid flex-wrap justify-center max-w-6xl grid-cols-2 mx-auto gap-x-4 sm:gap-0 sm:flex xl:justify-start">
                {isLoading
                  ? [...Array(12)].map((_, i) => (
                      <ProductWidgetLoading key={i} />
                    ))
                  : isProducts &&
                    isProducts.map((item, idx) => {
                      return (
                        <ProductWidget
                          data={item}
                          key={idx}
                          className="xs:min-w-[11rem] w-full sm:max-w-[12rem]"
                        />
                      );
                    })}
              </div>
              <div>
                <p>
                  total {isProducts.length} dari {isPagination?.total} Product
                </p>
              </div>
              <div
                className={`flex justify-center py-2 mt-4 ${
                  (isPagination?.total || 0) < parseInt(isLimit) && "hidden"
                }`}
              >
                <Pagination
                  total_pages={isPagination?.total_pages || 0}
                  getIsPage={getIsPage}
                  currenPage={+pg}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </LayoutV2>
  );
}
