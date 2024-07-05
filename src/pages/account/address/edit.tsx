import { ButtonBlack } from "@/components/button";
import { InputForm, TInputForm } from "@/components/input";
import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { MapCoordinateForm } from "@/components/maps";
import { ModalCompleteAddress, ModalWilayahAddress } from "@/components/modal";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useLayout } from "@/hooks/layouts";
import { useQuery } from "@/hooks/query";
import {
  IAddress,
  IArea,
  ICoordinat,
  ICoordinatRegionDetail,
  IRegion,
} from "@/types";
import { t } from "i18next";
import { useRouter } from "next/router";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";

export default function EditAdress() {
  const router = useRouter();
  const { isIdAddress } = useQuery();
  const { setIsSuccess, setIsMessage, setIsError } = useLayout();
  const [isAddress, setIsAddress] = useState<IAddress>();
  const [isCoordinat, setIsCoordinat] = useState<ICoordinat>();
  const [isLoading, setIsloading] = useState(false);
  const [isRegionDetail, setIsRegionDetail] =
    useState<ICoordinatRegionDetail>();
  const [handleError, setHandleError] = useState<any>({});
  const [isSaveAddress, setIsSaveAddress] = useState(false);
  const [isToolTipRegionOpen, setIsToolTipRegionOpen] = useState(0);
  const interval = useRef<NodeJS.Timer | undefined>();
  const addressRef: React.MutableRefObject<HTMLInputElement | null> =
    useRef(null);

  const [inputs, setInputs] = useState<TInputForm>({});
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    if (handleError && handleError[name]) {
      delete handleError[name];
    }
    setInputs(values => ({ ...values, [name]: value }));
  };

  const getCoordinat = async (idx: number) => {
    try {
      const respont = await ApiAxios.get(`/regions/area/${idx}`);
      const data = await respont.data.data;
      setIsRegionDetail(data);
      setIsCoordinat({ lat: data.lat, lng: data.lng });
      setInputs({ ...inputs, area_id: idx.toString() });
    } catch (error) {
      console.log("setIsCoordinat", error);
    }
  };

  const getAddressById = async () => {
    setIsloading(true);
    try {
      const response = await ApiAxios.get(`/address/${isIdAddress}`);
      const data = await response.data.data;
      setIsAddress(data);
      const { destination, ...filterData } = data;
      setInputs({
        ...filterData,
        address: data.destination.address,
        area_id: data.destination.area_id,
        direction: data.destination.direction,
      });
      setIsCoordinat({
        lat: parseFloat(data.destination.lat.toString()),
        lng: parseFloat(data.destination.lng.toString()),
      });
      const respontRegions = await ApiAxios.get(
        `/regions/area/${data.destination.area_id}`,
      );
      setIsRegionDetail(respontRegions.data.data);
      handleChange({
        target: {
          name: "area_id",
          value: data.destination.area_id,
        },
      } as ChangeEvent<HTMLInputElement>);
      setIsSaveAddress(true);
      setIsloading(false);
    } catch (error) {
      console.log(error);
      setIsloading(false);
    }
  };

  useEffect(() => {
    if (isIdAddress !== "") {
      if (isAddress) return;
      getAddressById();
      return;
    }
    router.replace(ROUTES.ADDRESS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isIdAddress, isAddress, router]);

  useEffect(() => {
    if (isToolTipRegionOpen > 0) {
      interval.current = setInterval(() => {
        setIsToolTipRegionOpen(prev => prev - 1);
      }, 1000);
    }
    return () => {
      clearInterval(interval.current);
    };
  }, [isToolTipRegionOpen]);

  const chekHandleError = () => {
    let resultsError = false;
    if (!inputs.receiver) {
      setHandleError((prev: any) => ({
        ...prev,
        receiver: "Penerima Harus di isi",
      }));
      resultsError = true;
    }
    if (!inputs.phone) {
      setHandleError((prev: any) => ({
        ...prev,
        phone: "Nomer Harus di isi",
      }));
      resultsError = true;
    }
    if (!inputs.name) {
      setHandleError((prev: any) => ({
        ...prev,
        name: "Name Harus di isi",
      }));
      resultsError = true;
    }
    if (!inputs.address) {
      setHandleError((prev: any) => ({
        ...prev,
        address: "address Harus di isi",
      }));
      resultsError = true;
    }
    if (!inputs.direction) {
      setHandleError((prev: any) => ({
        ...prev,
        direction: "direction Harus di isi",
      }));
      resultsError = true;
    }
    if (addressRef.current && window.outerWidth < 1024) {
      addressRef.current.scrollIntoView({ behavior: "smooth" });
      addressRef.current.focus();
    }
    return resultsError;
  };

  const handleUpdateAddress = async () => {
    if (!isRegionDetail) {
      setIsToolTipRegionOpen(3);
      return;
    }
    if (chekHandleError()) {
      if (addressRef.current && window.outerWidth < 1024) {
        addressRef.current.scrollIntoView({ behavior: "smooth" });
        addressRef.current.focus();
      }
      return;
    }
    setIsloading(true);
    try {
      await ApiAxios.patch(`/address/${isIdAddress}`, {
        ...inputs,
        lat: isCoordinat?.lat.toString(),
        lng: isCoordinat?.lng.toString(),
      });

      setIsSuccess(true);
      setIsMessage("Address Updated Success");
      setInputs({});
      setIsloading(false);
      if (router.back) {
        router.back();
        return;
      }
      router.push(ROUTES.ADDRESS);
    } catch (error: any) {
      console.log("submit", error);
      setIsError(true);
      setIsMessage(error.response.data.message);
      setHandleError(error.response.data.errors);
      setIsloading(false);
    }
  };

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div
          ref={addressRef}
          className="w-full mx-auto lg:min-w-[30rem] relative"
        >
          {isLoading && (
            <div className="absolute top-0 bottom-0 left-0 right-0 z-10 grid w-full place-items-center">
              <LoadingLoadData />
            </div>
          )}
          <div className="flex justify-between px-3 py-2">
            <div className="pb-2 min-w-max">
              <h3 className="text-xl font-bold">Tambah Alamat Baru</h3>
            </div>
          </div>
          <div className="grid-cols-2 gap-4 sm:p-4 xl:grid">
            <div className="my-2">
              <label className="font-bold text-brand-muted dark:text-zinc-200 after:content-['*'] after:ml-1 after:text-red-500">
                {t("pages.verifcation.user.form.recipientName")}
              </label>
              <InputForm
                type="text"
                name="receiver"
                value={inputs.receiver || ""}
                onChange={handleChange}
                className={handleError?.receiver && "ring-1 ring-red-400"}
              >
                {handleError?.receiver && (
                  <label className=" label">
                    <span className="text-red-400 label-text-alt">
                      {handleError?.receiver || ""}
                    </span>
                  </label>
                )}
              </InputForm>
            </div>
            <div className="my-2">
              <label className="font-bold text-brand-muted dark:text-zinc-200 after:content-['*'] after:ml-1 after:text-red-500">
                {t("pages.verifcation.user.form.recipientPhoneNumber")}
              </label>
              <InputForm
                type="text"
                name="phone"
                value={inputs.phone || ""}
                onChange={handleChange}
                placeholder="08123456789"
                className={handleError?.phone && "ring-1 ring-red-400"}
              >
                {handleError?.phone && (
                  <label className=" label">
                    <span className="text-red-400 label-text-alt">
                      {handleError?.phone || ""}
                    </span>
                  </label>
                )}
              </InputForm>
            </div>
          </div>
          <div className="min-w-max sm:px-4">
            <h3 className="text-xl font-bold">Alamat</h3>
          </div>
          <div className="grid gap-4 xl:grid-cols-2 sm:p-4">
            <div>
              <div className="my-2">
                <p className="font-bold text-brand-muted dark:text-zinc-200 after:content-['*'] after:ml-1 after:text-red-500">
                  Pilih Wilayah
                </p>
                <label htmlFor="wilayahAdd" className="relative cursor-pointer">
                  <div
                    className={`w-full input dark:bg-dark-components focus:outline-none mt-2 grid items-center text-left transition-all duration-300 ${
                      isToolTipRegionOpen > 0
                        ? "border-red-400"
                        : "border-zinc-200"
                    }`}
                  >
                    <div
                      className={`absolute h-0 left-0 right-0 top-0 tooltip tooltip-open tooltip-error transition-all duration-300
                        ${
                          isToolTipRegionOpen > 0 ? "opacity-100" : "opacity-0"
                        }`}
                      data-tip="Pilih Wilayah dulu!"
                    />
                    <p className="text-sm sm:text-base">
                      {`${isRegionDetail?.province.name ?? "Provinsi"}, ${
                        isRegionDetail?.city.name ?? "Kota"
                      }, ${isRegionDetail?.suburb.name ?? "Kecamatan"}, ${
                        isRegionDetail?.name ?? "Desa"
                      }`}
                    </p>
                  </div>
                </label>
              </div>
              <div className="my-2">
                <p className="font-bold text-brand-muted dark:text-zinc-200 after:content-['*'] after:ml-1 after:text-red-500">
                  {t("pages.verifcation.user.form.address")}
                </p>
                <label
                  onClick={() => {
                    if (!isRegionDetail) {
                      setIsToolTipRegionOpen(3);
                    }
                  }}
                  htmlFor={isRegionDetail ? "CompleteAddress" : undefined}
                  className={`
                    ${isRegionDetail ? "cursor-pointer" : "cursor-not-allowed"}
                  `}
                >
                  <div
                    className={`w-full input border-zinc-200 dark:bg-dark-components focus:outline-none mt-2 grid items-center min-h-[46px] h-max
                      ${handleError?.address && "ring-1 ring-red-400"}
                    `}
                  >
                    <p className="py-1 text-sm sm:text-base">
                      {isSaveAddress
                        ? inputs.address
                        : "misal (No rumah, detail jalan)"}
                    </p>
                  </div>
                </label>
              </div>
              <div className="my-2">
                <p className="font-bold text-brand-muted dark:text-zinc-200 after:content-['*'] after:ml-1 after:text-red-500">
                  {t("pages.verifcation.user.form.additionAddress")}
                </p>
                <label
                  onClick={() => {
                    if (!isRegionDetail) {
                      setIsToolTipRegionOpen(3);
                    }
                  }}
                  htmlFor={isRegionDetail ? "CompleteAddress" : undefined}
                  className={`
                    ${isRegionDetail ? "cursor-pointer" : "cursor-not-allowed"}
                  `}
                >
                  <div
                    className={`w-full input border-zinc-200 dark:bg-dark-components focus:outline-none mt-2 grid items-center min-h-[46px] h-max
                      ${handleError?.direction && "ring-1 ring-red-400"}
                    `}
                  >
                    <p className="py-1 text-sm sm:text-base">
                      {isSaveAddress
                        ? inputs.direction
                        : "misal (Contoh: Blok / Unit / Pagar coklat)"}
                    </p>
                  </div>
                </label>
              </div>
              <div className="my-2">
                <p className="font-bold text-brand-muted dark:text-zinc-200 after:content-['*'] after:ml-1 after:text-red-500">
                  {t("pages.verifcation.user.form.placeLabel")}
                </p>
                <label
                  htmlFor={isRegionDetail ? "CompleteAddress" : undefined}
                  className={
                    isRegionDetail ? "cursor-pointer" : "cursor-not-allowed"
                  }
                >
                  <div
                    className={`w-full input border-zinc-200 dark:bg-dark-components focus:outline-none mt-2 grid items-center min-h-[46px] h-max
                    ${handleError?.name && "ring-1 ring-red-400"}
                    `}
                  >
                    <p className="text-sm sm:text-base">
                      {isSaveAddress
                        ? inputs.name
                        : "misal (Rumah, Kantor, Kontrakan)"}
                    </p>
                  </div>
                </label>
              </div>
            </div>
            {/* <div
              className={`relative ${isSaveAddress ? "h-96 xl:h-full" : ""}`}
            >
              <label
                htmlFor={isRegionDetail ? "CompleteAddress" : undefined}
                className="absolute top-0 bottom-0 left-0 right-0 z-10 cursor-pointer"
              />
              {isSaveAddress && (
                <MapCoordinateForm
                  hideOpition
                  coordinat={isCoordinat}
                  markerShow={isCoordinat && true}
                />
              )}
            </div> */}
          </div>

          <div className="pt-4 text-center">
            <ButtonBlack
              className={`w-48
                ${
                  isSaveAddress && isCoordinat
                    ? ""
                    : "opacity-70 cursor-not-allowed"
                }
              `}
              onClick={handleUpdateAddress}
            >
              Simpan
            </ButtonBlack>
          </div>
        </div>
        <ModalWilayahAddress htmlFor="wilayahAdd" getCoordinat={getCoordinat} />
        <ModalCompleteAddress
          isRegionDetail={isRegionDetail}
          setIsCoordinat={setIsCoordinat}
          isCoordinat={isCoordinat}
          htmlFor="CompleteAddress"
          handleChange={handleChange}
          inputs={inputs}
          setIsSaveAddress={setIsSaveAddress}
          setHandleError={setHandleError}
          handleError={handleError}
        />
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
