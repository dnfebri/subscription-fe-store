import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { Pagination } from "@/components/pagination";
import { WidgetMyOrder } from "@/components/widgets";
import { ORDER_STATUS } from "@/constant/order";
import { ApiAxios } from "@/helpers/axios";
import { Capitalize } from "@/helpers/common";
import { IOrder, IPagination } from "@/types";
import { t } from "i18next";
import React, { FormEvent, useState } from "react";
import { BiSearch } from "react-icons/bi";
import { useQuery } from "@tanstack/react-query";
import { useLayout } from "@/hooks/layouts";

export default function MyOrder() {
  const [isPagination, setIsPagination] = useState<IPagination>();
  const layout = useLayout();
  const [isPage, setIsPage] = useState("1");
  const [isLimit, setIsLimit] = useState("8");
  const [isStatusOrder, setIsStatusOrder] = useState("");
  const [isInvoice, setIsInvoice] = useState("");
  const getMyOrder = async ({ queryKey }: any) => {
    const [_key, { invoice, page, status }] = queryKey;
    let andStatus = "";
    let andInvoice = "";
    if (status !== "") {
      andStatus = `&status=${isStatusOrder}`;
    }
    if (invoice !== "") {
      andInvoice = `&invoice=${isInvoice}`;
    }
    try {
      const response = await ApiAxios.get(
        `/order?page=${page}&limit=${isLimit}` + andStatus + andInvoice,
      );
      const data = response.data;
      setIsPagination(data.metadata);
      return data.data;
    } catch (error: any) {
      console.log("getMyOrder", error);
    }
  };

  const getIsPage = (cur: string) => {
    setIsPage(cur);
  };
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsStatusOrder("");
    setIsPage("1");
  };

  const { data, isLoading, refetch } = useQuery<IOrder[]>({
    queryKey: [
      "getMyOrder",
      { page: isPage, status: isStatusOrder, invoice: isInvoice },
    ],
    queryFn: async key => {
      try {
        return getMyOrder(key);
      } catch (error) {
        throw error;
      }
    },
  });

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="relative w-full px-2 mx-auto sm:max-w-max lg:max-w-full">
          {layout.isLoading && (
            <div className="absolute top-0 bottom-0 left-0 right-0" />
          )}
          <div className="justify-between my-2 md:flex">
            <div className="pb-2 min-w-max">
              <h3 className="text-xl font-bold">Pesanan Saya</h3>
            </div>
          </div>
          <div className={`relative my-4 justify-end w-full`}>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="invoice"
                onChange={e => {
                  setIsInvoice(e.target.value);
                }}
                value={isInvoice}
                placeholder={`${t("common.searchMyOrder")}`}
                className="w-full transition-all duration-300 input-bordered input"
              />
              <button type="submit" className="absolute top-0 bottom-0 right-4">
                <i className="text-2xl transition-all duration-300 hover:text-3xl">
                  <BiSearch />
                </i>
              </button>
            </form>
          </div>
          <div className={`relative grid gap-2 my-4 w-full`}>
            <div className="flex items-center justify-between">
              <p className="font-bold">Status</p>
              <button
                onClick={() => {
                  setIsStatusOrder("");
                  setIsInvoice("");
                }}
                className="right-0 font-bold text-red-500 md:absolute"
              >
                Reset Filter
              </button>
            </div>
            <div className="flex flex-wrap gap-1">
              {ORDER_STATUS.map((btn, idx) => (
                <button
                  onClick={() => {
                    setIsStatusOrder(btn.key);
                  }}
                  className={`px-2 py-1 border rounded transition-all duration-300
                      hover:bg-zinc-100 dark:hover:bg-zinc-800
                      ${
                        btn.key === isStatusOrder &&
                        "text-brand border-brand bg-yellow-100"
                      }
                    `}
                  key={idx}
                >
                  {Capitalize(btn.name)}
                </button>
              ))}
            </div>
          </div>
          {data && data.length === 0 ? (
            isInvoice ? (
              <div className="grid text-3xl font-black min-h-[10rem] place-items-center ">
                <h3>Order Tidak Ditemukan</h3>
              </div>
            ) : (
              <div className="grid text-3xl font-black min-h-[10rem] place-items-center ">
                <h3>Belum Ada Orderan</h3>
              </div>
            )
          ) : (
            data &&
            data?.map((item, idx) => (
              <WidgetMyOrder getMyOrder={refetch} key={idx} data={item} />
            ))
          )}
          <div>
            <p>
              total {data?.length} dari {isPagination?.total}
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
            />
          </div>
        </div>
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
