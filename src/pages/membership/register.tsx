import { ButtonBlack } from "@/components/button";
import { InputForm, TInputForm } from "@/components/input";
import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { t } from "i18next";
import { useRouter } from "next/router";
import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { FilePondFile } from "filepond";
import { registerPlugin } from "react-filepond";

import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import { ROUTES } from "@/constant/routes";
import { useUser } from "@/hooks/user";
import { useLayout } from "@/hooks/layouts";
import { ApiAxios } from "@/helpers/axios";
import { IOrder } from "@/types";
import {
  MembershipRegisterDeficient,
  MembershipWaitingReview,
} from "@/components/section";
import { useAuth } from "@/hooks/auth";
import Link from "next/link";
import { TBankName } from "@/types/tBankName";
import { WidgetSelectSearch } from "@/components/widgets";
import { BANK_NAME } from "@/constant/bankName";
registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview);

interface IFiles {
  ktp: File[];
  passbook: File[];
}

export default function MembershipRegister() {
  const router = useRouter();
  const { setIsSuccess, setIsMessage, setIsError, isLoading } = useLayout();
  const { isMembership, isStatusMembership } = useUser();
  const { getMeCheck } = useAuth();
  const [metCondition, setMetCondition] = useState(false);
  const [isAgree, setIsAgree] = useState(false);
  const [isHandleValidImg, setIsHandleValidImg] = useState({
    ktp: "",
    passbook: "",
  });
  const [isNote, setIsNote] = useState();
  const [files, setFiles] = useState<IFiles>({
    ktp: [],
    passbook: [],
  });
  // const [isLoading, setIsLoading] = useState(false);
  const [inputs, setInputs] = useState<TInputForm>({});

  const [isBankNameFil, setIsBankNameFil] = useState<TBankName[]>(BANK_NAME);
  const [isBankNameOpen, setIsBankNameOpen] = useState(false);
  const [isBankName, setIsBankName] = useState<string>("Pilih Nama Bank");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setInputs(values => ({ ...values, [name]: value }));
  };
  const handleSubmit = async (el: FormEvent<HTMLFormElement>) => {
    el.preventDefault();
    // if (files.ktp.length < 1 || files.passbook.length < 1) {
    //   setIsError(true);
    //   setIsMessage("Gambar Belum Anda Upload!");
    //   return;
    // }
    // if (isHandleValidImg.ktp !== "" || isHandleValidImg.passbook !== "") {
    //   setIsError(true);
    //   setIsMessage("File Yang Anda Upload Belum Benar!");
    //   return;
    // }
    const formData = new FormData();
    formData.append("nik", inputs.nik);
    formData.append("bank_name", inputs.bank_name);
    formData.append("owner", inputs.owner);
    formData.append("account_number", inputs.account_number);
    formData.append("ktp", files.ktp[0]);
    formData.append("passbook", files.passbook[0]);
    try {
      if (isStatusMembership === "rejected") {
        await ApiAxios.patch(`/membership`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        await ApiAxios.post(`/membership`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      }
      setInputs({});
      setFiles({
        ktp: [],
        passbook: [],
      });
      setIsSuccess(true);
      setIsMessage("Pendaftaran Membership Berhasil Terkirim");
      getMeCheck();
      router.push(ROUTES.MEMBERSHIP_WAITING);
    } catch (error: any) {
      console.log(error);
      setIsError(true);
      setIsMessage(error.response.data.message);
    }
  };

  const handleUploadFile = (fileItems: FilePondFile[], key: string) => {
    const formatImage = ["image/png", "image/jpeg", "image/webp"];
    if (fileItems.length > 0) {
      if (fileItems[0].fileSize > 5000000) {
        setIsHandleValidImg(value => ({
          ...value,
          [key]: "Maximal Gambar 5mb",
        }));
      } else if (!formatImage.includes(fileItems[0].fileType)) {
        setIsHandleValidImg(value => ({
          ...value,
          [key]: "File yang Anda Upload Bukan Gambar/Foto",
        }));
      } else {
        setIsHandleValidImg(value => ({ ...value, [key]: "" }));
      }
      const uploadedFiles = fileItems.map(fileItem => fileItem.file as File);
      setFiles(value => ({ ...value, [key]: uploadedFiles }));
      return;
    }
    setFiles(value => ({ ...value, [key]: [] }));
    setIsHandleValidImg(value => ({ ...value, [key]: "" }));
  };

  const getOrder = async () => {
    try {
      const response = await ApiAxios.get(`/membership/eligible`);
      const eligible: boolean = response.data.data;
      setMetCondition(eligible);
    } catch (error: any) {
      console.log("getOrder", error);
    }
  };

  const getMembership = async () => {
    try {
      const response = await ApiAxios.get(`/membership`);
      setIsNote(response.data.data.note);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isStatusMembership === "active") {
      router.push(ROUTES.MEMBERSHIP);
      return;
    }
    if (!metCondition) {
      getOrder();
      return;
    }
    if (!isNote) {
      getMembership();
    }
  }, [isStatusMembership, isNote, metCondition, router]);

  const filterInput = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name.toLocaleLowerCase() === "bank_name") {
      setIsBankNameFil(
        BANK_NAME.filter(item =>
          item.name.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
        ),
      );
      return;
    }
  };

  if (isMembership && isStatusMembership === "review") {
    return (
      <LayoutV2 auth>
        <LayoutDashboardV2>
          <MembershipWaitingReview />
        </LayoutDashboardV2>
      </LayoutV2>
    );
  }

  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="grid gap-3 ">
          <h3 className="text-2xl font-extrabold text-center">
            {t("Membership")}
          </h3>
          {isStatusMembership === "rejected" && (
            <div>
              <p className="text-sm text-center text-red-400">
                Form Pemdaftaran Anda di Tolak, silahakan isi Form lagi dengan
                benar
              </p>
              <p className="text-sm text-center text-red-400">
                *Note: {isNote}
              </p>
            </div>
          )}
          {!metCondition ? (
            <MembershipRegisterDeficient />
          ) : (
            <div className="max-w-xl p-6 mx-auto rounded-lg shadow-2xl">
              <p className="text-sm text-center">
                {t(
                  "Lihat pertumbuhan Anda dan dapatkan dukungan konsultasi seputar otomotif!",
                )}
              </p>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 mt-4">
                  <div>
                    <label className="font-bold text-brand-muted dark:text-zinc-200">
                      {t("NIK")}
                    </label>
                    <InputForm
                      type="text"
                      name="nik"
                      value={inputs.nik || ""}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Upload KTP */}
                  {/* <div className="grid gap-2">
                    <label className="font-bold text-brand-muted dark:text-zinc-200">
                      Foto KTP
                    </label>
                    <div
                      className={
                        isHandleValidImg.ktp !== ""
                          ? "outline outline-1 rounded-lg outline-red-500 overflow-hidden"
                          : ""
                      }
                    >
                      <FilePond
                        files={files.ktp}
                        allowReorder={true}
                        allowMultiple={true}
                        onupdatefiles={e => handleUploadFile(e, "ktp")}
                        maxFiles={1}
                        name="ktp"
                        labelIdle='Drag & Drop your image or <span class="filepond--label-action">Browse</span>'
                      />
                    </div>
                    {isHandleValidImg.ktp !== "" && (
                      <p className="text-xs text-red-500">
                        {isHandleValidImg.ktp}
                      </p>
                    )}
                  </div> */}
                  <div>
                    <label className="font-bold text-brand-muted dark:text-zinc-200">
                      {t("Nama Bank")}
                    </label>
                    <WidgetSelectSearch
                      isName={isBankName}
                      isOpen={isBankNameOpen}
                      setIsOpen={e => {
                        setIsBankNameOpen(e);
                      }}
                      inputName="bank_name"
                      filterInput={filterInput}
                    >
                      <ul className="list-reset">
                        {isBankNameFil.length > 0 &&
                          isBankNameFil.map((item, idx) => (
                            <li key={idx}>
                              <button
                                className="block w-full p-2 text-left text-black cursor-pointer hover:bg-gray-200"
                                onClick={() => {
                                  setIsBankName(item.name);
                                  setIsBankNameOpen(!isBankNameOpen);
                                  setInputs(values => ({
                                    ...values,
                                    bank_name: item.name,
                                  }));
                                }}
                                type="button"
                              >
                                <p>{item.name}</p>
                              </button>
                            </li>
                          ))}
                      </ul>
                    </WidgetSelectSearch>
                  </div>
                  <div>
                    <label className="font-bold text-brand-muted dark:text-zinc-200">
                      {t("Nama Pemilik Rekening")}
                    </label>
                    <InputForm
                      type="text"
                      name="owner"
                      value={inputs.owner || ""}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label className="font-bold text-brand-muted dark:text-zinc-200">
                      {t("Nomor Rekening")}
                    </label>
                    <InputForm
                      type="text"
                      name="account_number"
                      value={inputs.account_number || ""}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Upload Buku Tabungan */}
                  {/* <div className="grid gap-2">
                    <label className="font-bold text-brand-muted dark:text-zinc-200">
                      Foto Buku Tabungan
                    </label>
                    <div
                      className={
                        isHandleValidImg.passbook !== ""
                          ? "outline outline-1 rounded-lg outline-red-500 overflow-hidden"
                          : ""
                      }
                    >
                      <FilePond
                        files={files.passbook}
                        allowReorder={true}
                        allowMultiple={true}
                        onupdatefiles={e => handleUploadFile(e, "passbook")}
                        maxFiles={1}
                        name="passbook"
                        labelIdle='Drag & Drop your image or <span class="filepond--label-action">Browse</span>'
                      />
                    </div>
                    {isHandleValidImg.passbook !== "" && (
                      <p className="text-xs text-red-500">
                        {isHandleValidImg.passbook}
                      </p>
                    )}
                  </div> */}
                  <div className="my-2">
                    <Link
                      href={ROUTES.CODE_ETHICS}
                      target="_blank"
                      className="ml-1 text-sm text-brand"
                    >
                      Kode Etik PT MIG
                    </Link>
                    <label className="flex-row-reverse cursor-pointer label">
                      <p className="mx-2 label-text dark:text-brand-light">
                        Saya Telah Membaca dan Mengertim Serta Menyetujui
                        kebijakan dan Prosedur
                      </p>
                      <input
                        type="checkbox"
                        className="checkbox checkbox-warning checkbox-sm"
                        onChange={e => setIsAgree(e.target.checked)}
                      />
                    </label>
                  </div>
                  <div className="my-2">
                    <ButtonBlack
                      className={`w-full ${
                        !isAgree && "cursor-not-allowed bg-opacity-60"
                      }`}
                      type={isAgree ? "submit" : "button"}
                    >
                      <p>
                        {isLoading
                          ? t("pages.common.loading")
                          : t("pages.register.label")}
                      </p>
                    </ButtonBlack>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
