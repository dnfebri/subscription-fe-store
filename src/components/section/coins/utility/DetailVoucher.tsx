import { Image } from "@/components/utility";
import { ENDPOINT } from "@/constant/api.endpoint";
import { COIN } from "@/constant/coin";
import { DUMMY_API } from "@/constant/dummy";
import { ROUTES } from "@/constant/routes";
import { TAB_COIN } from "@/constant/tab";
import { ApiAxios } from "@/helpers/axios";
import { useAuth } from "@/hooks/auth";
import { useLayout } from "@/hooks/layouts";
import { TCoinRewardList } from "@/types/tCoinReward";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { BsArrowLeftCircle } from "react-icons/bs";
import Skeleton from "react-loading-skeleton";
import Swal from "sweetalert2";
import { BannerDetailVoucher } from "./widget";
import { URL_CDN } from "@/lib/config";
import { NO_IMAGE } from "@/constant/common";

type TDetailVoucherProps = {
  back: () => void;
  isDetailId: number;
};

export const DetailVoucher = (props: TDetailVoucherProps) => {
  const { setIsMessage, setIsSuccess, setIsError } = useLayout();
  const { getMeCheck } = useAuth();
  const router = useRouter();
  const { back, isDetailId } = props;
  const [isLoading, setIsLoading] = useState(false);
  const [isStatus, setIsStatus] = useState<string>();
  let tab: string = router.query.tab as string;

  const handleExchange = () => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success mx-2",
        cancelButton: "btn btn-error mx-2",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
      .fire({
        title: "Enter your password",
        input: "password",
        inputLabel: "Password",
        text: "Apakah Anda Ingin Menukarkan Coin",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Tukarkan",
        cancelButtonText: "Cancel!",
        reverseButtons: true,
      })
      .then(result => {
        if (result.isConfirmed) {
          changeReward(result.value);
        }
      });
  };

  const changeReward = async (pass: string) => {
    setIsLoading(true);
    try {
      await ApiAxios.post(`${ENDPOINT.coinReedem.DEFAULT}`, {
        coin_reward_id: isDetailId,
        password: pass,
      });
      setIsSuccess(true);
      setIsMessage("Penukaran Berhasil");
      getMeCheck();
      router.push(
        { pathname: ROUTES.COINS, query: { tab: "exchanged" } },
        undefined,
        { shallow: true },
      );
    } catch (error: any) {
      console.log(error);
      setIsError(true);
      setIsMessage(error.response.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getDetailVoucher = async ({ queryKey }: any) => {
    const [_key, { id }] = queryKey;
    try {
      let response: AxiosResponse<any, any>;
      if (router.query.tab === TAB_COIN.exchanged) {
        response = await ApiAxios.get(`${ENDPOINT.coinReedem.DEFAULT}/${id}`);
        setIsStatus(response.data.status);
        return response.data.coin_reward;
      } else {
        response = await ApiAxios.get(`${ENDPOINT.coinRewards.DEFAULT}/${id}`);
        return response.data;
      }
    } catch (error) {
      console.log("getDetailVoucher", error);
      return error;
    }
  };

  const { data, status } = useQuery<TCoinRewardList>({
    queryKey: ["getDetailVoucher", { id: isDetailId }],
    queryFn: key => getDetailVoucher(key),
  });

  return (
    <div className="mx-auto font-black sm:max-w-3xl xl:max-w-5xl">
      <div className="flex items-center gap-2 hover:cursor-pointer">
        <button onClick={back}>
          <BsArrowLeftCircle className="text-2xl" />
        </button>
        <h2 className="text-xl">Detail Kupon</h2>
      </div>
      <div className="mt-4 overflow-hidden rounded-t-xl">
        <div className="aspect-[2/1] w-full">
          {status === "pending" ? (
            <Skeleton className="object-cover object-center w-full h-full" />
          ) : (
            data && (
              <React.Fragment>
                <Image
                  alt="Banner"
                  src={
                    data?.banner
                      ? `${URL_CDN}/${data?.banner}`
                      : URL_CDN + NO_IMAGE
                  }
                  className="hidden object-cover object-center w-full h-full md:block"
                />
                <div className="md:hidden">
                  <BannerDetailVoucher alt={data?.name} src={data.banner} />
                </div>
              </React.Fragment>
            )
          )}
        </div>
        <div className="flex items-center justify-between px-2 py-4 border-b">
          <p className="text-xl">
            {status === "pending" ? <Skeleton width={150} /> : data?.name}
          </p>
          {tab !== "exchanged" && status === "pending" ? (
            <Skeleton height={25} width={100} />
          ) : isStatus ? (
            <p
              className={`${
                (isStatus.toLowerCase() !== COIN.status.pending &&
                  "text-yellow-600") ||
                (isStatus.toLowerCase() !== COIN.status.proses &&
                  "text-blue-600")
              }`}
            >
              {isStatus}
            </p>
          ) : (
            <button
              className={`px-3 py-1 border rounded-lg ${
                isLoading
                  ? "text-brand-muted"
                  : "hover:text-brand hover:shadow-cardHover hover:shadow-yellow hover:border-brand"
              } transition-all duration-300`}
              onClick={handleExchange}
            >
              {isLoading ? "Proses..." : "Tukarkan"}
            </button>
          )}
        </div>
        <div className="my-4 font-normal">
          {status === "pending" ? (
            <Skeleton count={3} />
          ) : (
            <div
              dangerouslySetInnerHTML={{
                __html: data?.term_and_condition || "",
              }}
            />
          )}
        </div>
        <div className="my-4 font-normal">
          {status === "pending" ? (
            <Skeleton count={10} />
          ) : (
            <div
              dangerouslySetInnerHTML={{ __html: data?.description || "" }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
