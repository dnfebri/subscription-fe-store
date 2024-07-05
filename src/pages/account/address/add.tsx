import { ButtonBlack } from "@/components/button";
import { InputForm, TInputForm } from "@/components/input";
import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { ModalCompleteAddress, ModalWilayahAddress } from "@/components/modal";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useLayout } from "@/hooks/layouts";
import { ICoordinat, ICoordinatRegionDetail, IRegion } from "@/types";
import { t } from "i18next";
import { useRouter } from "next/router";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";

export default function AddAddress() {
  const router = useRouter();
  const { setIsSuccess, setIsMessage, setIsError } = useLayout();
  const [isLoading, setIsloading] = useState(false);
  const [isCoordinat, setIsCoordinat] = useState<ICoordinat>();
  const [isRegionDetail, setIsRegionDetail] =
    useState<ICoordinatRegionDetail>();
  const [handleError, setHandleError] = useState<any>({ phone: "" });
  const [isSaveAddress, setIsSaveAddress] = useState(false);
  const [isToolTipRegionOpen, setIsToolTipRegionOpen] = useState(0);
  const [isValidPhone, setIsValidPhone] = useState(true);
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
    if (name === "phone") {
      checkPhone(value);
    }
    setInputs(values => ({ ...values, [name]: value }));
  };

  const phoneNumberRegex = /^(8)[1-9]{1}[0-9]+$/;
  const checkPhone = (value: string) => {
    const isValidPhoneNumber = value ? phoneNumberRegex.test(value) : true;
    setIsValidPhone(isValidPhoneNumber);
    if (value.length <= 0) {
      delete handleError.phone;
      return;
    }
    if (!isValidPhoneNumber) {
      setHandleError({
        ...handleError,
        phone: "Format diawali dengan angka 8",
      });
      return;
    }
    if (value.length > 0 && value.length < 8) {
      setHandleError({
        ...handleError,
        phone: "Minimal 8 Karakter",
      });
      return;
    }
    delete handleError.phone;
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
    return resultsError;
  };

  const handleAddAddress = () => {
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

    if (!isValidPhone) {
      // Swal.fire({
      //   title: "Format Number Anda tidak Sesuai",
      //   text: "Apakah Anda ingin melanjudkannya?",
      //   icon: "warning",
      //   showCancelButton: true,
      //   confirmButtonColor: "#3ed630",
      //   cancelButtonColor: "#d33",
      //   confirmButtonText: "Ya, Lanjut",
      //   cancelButtonText: "Check Lagi!",
      // }).then(result => {
      //   if (result.isConfirmed) {
      //     setIsloading(true);
      //     executeAddAddress();
      //   }
      // });
      setIsError(true);
      setIsMessage("Format Number Anda tidak Sesuai!");
      return;
    }
    executeAddAddress();
  };

  const executeAddAddress = async () => {
    const formInput = { ...inputs };
    const phone = "+62" + inputs.phone;
    formInput.phone = phone.replaceAll(" ", "");
    // console.log(formInput);
    // setIsloading(false);
    // return;
    try {
      await ApiAxios.post(`/address`, {
        ...formInput,
        lat: isCoordinat?.lat.toString(),
        lng: isCoordinat?.lng.toString(),
      });
      setIsSuccess(true);
      setIsMessage("Address created Add Success");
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
                placeholder="8123456789"
                className={`pl-14 ${
                  handleError?.phone && "ring-1 ring-red-400"
                }`}
                required
              >
                <div
                  className={`absolute top-0 grid h-12 px-2 border rounded-lg rounded-r-none bg-zinc-200 place-items-center ${
                    !isValidPhone && "ring-red-500 ring-r-0"
                  }`}
                >
                  +62
                </div>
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
                    <p
                      className={`text-sm sm:text-base ${
                        !isRegionDetail?.name && "text-brand-muted/70"
                      }`}
                    >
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
                    <p
                      className={`py-1 text-sm sm:text-base ${
                        !isSaveAddress && "text-brand-muted/70"
                      }`}
                    >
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
                    <p
                      className={`py-1 text-sm sm:text-base ${
                        !isSaveAddress && "text-brand-muted/70"
                      }`}
                    >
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
                    <p
                      className={`text-sm sm:text-base ${
                        !isSaveAddress && "text-brand-muted/70"
                      }`}
                    >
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
              // disabled={!isSaveAddress && !isCoordinat}
              className={`w-48
                ${
                  isSaveAddress && isCoordinat
                    ? ""
                    : "opacity-70 cursor-not-allowed"
                }
              `}
              onClick={handleAddAddress}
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
          isSaveAddress={isSaveAddress}
          setIsSaveAddress={setIsSaveAddress}
          setHandleError={setHandleError}
          handleError={handleError}
          addResetInputs
        />
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
