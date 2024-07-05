/* eslint-disable @next/next/no-img-element */
import { ButtonBlack } from "@/components/button";
import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { Pagination } from "@/components/pagination";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { MoneyFormat } from "@/helpers/common";
import { useAuth } from "@/hooks/auth";
import { URL_CDN } from "@/lib/config";
import { IBalance, IPagination } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Balance() {
  const { isBalance, isOrderBalance } = useAuth();
  const [isPage, setIsPage] = useState("1");
  const [isLimit, setIsLimit] = useState("10");
  const [isPagination, setIsPagination] = useState<IPagination>();
  const [isBalances, setIsBalances] = useState<IBalance[]>();

  const getBalance = async (page: string = isPage) => {
    try {
      const response = await ApiAxios.get(
        `balance?page=${page}&limit=${isLimit}`,
      );
      const data = response.data;
      setIsBalances(data.data);
      setIsPagination(data.metadata);
      setIsPage(data.metadata.current_page);
    } catch (error: any) {
      console.log("getBalance", error);
    }
  };

  useEffect(() => {
    getBalance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBalance]);

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="flex flex-col items-center justify-between gap-6 p-4 overflow-hidden bg-gray-100 rounded-lg dark:bg-dark-components md:flex-row sm:p-6 ">
          <div className="flex items-center w-full gap-4 sm:w-max sm:justify-center">
            <div className="flex items-center gap-4 mx-auto max-w-max md:mx-0">
              <Image
                src={"/assets/icons/money.png"}
                alt="Status Membership"
                width={50}
                height={50}
                className="hidden xs:block"
              />
              <div>
                <p className="text-sm text-brand-muted">Komisi</p>
                <p className="text-xl font-black">{MoneyFormat(isBalance)}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 mx-auto max-w-max md:mx-0">
              <Image
                src={"/assets/icons/money.png"}
                alt="Status Membership"
                width={50}
                height={50}
                className="hidden xs:block"
              />
              <div>
                <p className="text-sm text-brand-muted">Total Saldo</p>
                <p className="text-xl font-black">
                  {MoneyFormat(isOrderBalance)}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-around mx-auto sm:flex-row gap-y-6 max-w-max md:mx-0">
            <Link href={ROUTES.BALANCE_WITHDRAW}>
              <ButtonBlack>
                <p className="px-10">Tarik Saldo</p>
              </ButtonBlack>
            </Link>
          </div>
        </div>

        <div className="relative my-6 overflow-hidden overflow-x-auto no-scrollbar rounded-xl">
          <table className="w-full text-sm text-left text-brand-muted dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-200 dark:bg-dark-components">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Reference
                </th>
                <th scope="col" className="px-6 py-3">
                  Total Transaksi
                </th>
                <th scope="col" className="px-6 py-3">
                  Before
                </th>
                <th scope="col" className="px-6 py-3">
                  After
                </th>
                <th scope="col" className="px-6 py-3">
                  Status
                </th>
                <th scope="col" className="px-6 py-3">
                  Type
                </th>
                <th scope="col" className="px-6 py-3">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {isBalances?.map((row, idx) => (
                <tr className="border-b dark:border-gray-700" key={idx}>
                  <td className="px-6 py-4">{row.reference}</td>
                  <td className="px-6 py-4 ">
                    <span className="min-w-max">{MoneyFormat(row.amount)}</span>
                  </td>
                  <td className="px-6 py-4 ">
                    <span className="min-w-max">{MoneyFormat(row.before)}</span>
                  </td>
                  <td className="px-6 py-4 ">
                    <span className="min-w-max">{MoneyFormat(row.after)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="grid place-items-center">
                      {row.withdraw?.status ?? ""}
                      {row.withdraw?.file && (
                        <Link
                          href={`${URL_CDN}/${row.withdraw.file}`}
                          className="text-brand"
                          target="_blank"
                        >
                          Lihat Bukti
                        </Link>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 capitalize">{row.type}</td>
                  <td className="px-6 py-4">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-center mx-auto mt-4 scale-75">
            <Pagination
              total_pages={isPagination?.total_pages || 0}
              getIsPage={getBalance}
            />
          </div>
        </div>
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
