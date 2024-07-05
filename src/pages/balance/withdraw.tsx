import { IconBack } from "@/components/icons";
import { Layout, LayoutV2 } from "@/components/layout";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { FormatNumber, MoneyFormat } from "@/helpers/common";
import { useAuth } from "@/hooks/auth";
import { useLayout } from "@/hooks/layouts";
import { useUser } from "@/hooks/user";
import { IAccountBank } from "@/types";
import { t } from "i18next";
import Link from "next/link";
import React, { ChangeEvent, useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function WithdrawBalace() {
  const { isLoading, setIsError, setIsMessage } = useLayout();
  const { getMeCheck, isBalance, isOrderBalance } = useAuth();
  const { isStatusMembership } = useUser();
  const [isAmount, setIsAmount] = useState("");
  const [isApprove, setIsApprove] = useState<string>("");
  const [isAccountBank, setIsAccountBank] = useState<IAccountBank>();
  const withdrawbalance = async (password: string) => {
    try {
      await ApiAxios.post(`/balance/withdraw`, {
        amount: isAmount,
        type: isApprove,
        password: password,
      });
      getMeCheck();
      Swal.fire("Success!", "Penarikan anda segera di proses", "success");
      setIsAmount("");
    } catch (error: any) {
      console.log("withdrawbalance", error);
      setIsError(true);
      setIsMessage("Penarikan gagal!");
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (+isAmount > isBalance) {
      setIsError(true);
      setIsMessage("Balance Anda Tidak Cukup");
      return;
    }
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
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Tarik Saldo",
        cancelButtonText: "Cancel!",
        reverseButtons: true,
      })
      .then(result => {
        if (result.isConfirmed) {
          withdrawbalance(result.value);
        }
      });
  };

  const getAccountBank = async () => {
    try {
      const response = await ApiAxios.get(`/membership`);
      const data = response.data.data;
      setIsAccountBank(data);
    } catch (error: any) {
      console.log("getAccountBank", error);
    }
  };
  useEffect(() => {
    getAccountBank();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    // Remove any non-digit characters from the input
    const numericValue = e.target.value.replace(/\D/g, "");
    setIsAmount(numericValue);
  };

  return (
    <LayoutV2 auth>
      <div className="py-4">
        <div className="relative max-w-5xl mx-auto">
          <div className="absolute top-0 left-0">
            <Link href={ROUTES.BALANCE}>
              <IconBack />
            </Link>
          </div>
          <h3 className="text-2xl font-extrabold text-center">Tarik Saldo</h3>
          <div className="max-w-xl p-4 mx-auto mt-12 shadow-xl rounded-xl md:p-6">
            <div className="flex items-center justify-between text-lg font-extrabold">
              <p>Saldo Tersedia</p>
              <p>{MoneyFormat(isBalance)}</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="my-4 form-control">
                <label className="label">
                  <span className="font-extrabold">
                    Nominal penarikan saldo
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAmount(isBalance.toString())}
                    className="label-text text-brand"
                  >
                    Max
                  </button>
                </label>
                <label
                  className={`input-group ${
                    Number(isAmount) > 0 &&
                    Number(isAmount) < 50000 &&
                    "outline-1 outline rounded-lg outline-red-500"
                  } ${
                    +isAmount > isBalance && "outline-red-500"
                  } outline rounded-lg outline-1`}
                >
                  <span>Rp</span>
                  <input
                    type="text"
                    onChange={handleChange}
                    value={isAmount ? FormatNumber(parseInt(isAmount)) : ""}
                    placeholder="50.000"
                    className={`w-full input input-bordered focus:outline-none`}
                  />
                </label>
                <label className={`label`}>
                  <span
                    className={`label-text-alt ${
                      Number(isAmount) > 0 &&
                      Number(isAmount) < 50000 &&
                      "text-red-500"
                    }`}
                  >
                    Minimal Penarikan saldo Rp 50.000
                  </span>
                  {+isAmount > isBalance && (
                    <span
                      className={`label-text-alt text-red-500 ${
                        Number(isAmount) > 0 &&
                        Number(isAmount) < 50000 &&
                        "text-red-500"
                      }`}
                    >
                      Saldo Anda Tidak Cukup!
                    </span>
                  )}
                </label>
              </div>
              <div className="my-4">
                <label className="font-extrabold">Rekening Tujuan</label>
                {isAccountBank && isAccountBank.account_number ? (
                  <div className="grid gap-4 my-2">
                    <div className="flex items-center justify-between gap-4 p-4 overflow-hidden border rounded-xl">
                      <div className="w-full">
                        <div className="flex items-center justify-between">
                          <p className="font-black">
                            <span className="font-normal">Nama Bank :</span>{" "}
                            {isAccountBank.bank_name}
                          </p>
                          <p className="text-sm text-brand-muted">
                            {isAccountBank.account_number}
                          </p>
                        </div>
                        <p className="font-black">
                          <span className="font-normal">a.n :</span>{" "}
                          {isAccountBank.owner.toUpperCase()}
                        </p>
                      </div>
                      <div>
                        <input
                          type="radio"
                          name="rekBank"
                          className="radio radio-warning"
                          value={`bank`}
                          onChange={e => setIsApprove(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ) : null}
                <div className="grid gap-4 my-2">
                  <div className="flex items-center justify-between gap-4 p-4 overflow-hidden border rounded-xl">
                    <div className="w-full">
                      <div className="flex items-center justify-between">
                        <p>Saldo Belanja Anda Saat Ini </p>
                      </div>
                      <p className="font-black">
                        {MoneyFormat(isOrderBalance)}
                      </p>
                    </div>
                    <div>
                      <input
                        type="radio"
                        name="rekBank"
                        className="radio radio-warning"
                        value={`wallet`}
                        onChange={e => setIsApprove(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid items-center justify-between w-full gap-4 my-5 sm:gap-0 sm:flex">
                <p className="leading-relaxed sm:max-w-xs">
                  Setelah klik kirim permintaan, kamu setuju dengan Syarat &
                  Ketentuan Tarik Saldo
                </p>
                <div className="flex justify-center">
                  {isAccountBank?.account_number && isAmount ? (
                    <button
                      disabled={
                        !isAmount && !isApprove !== Number(isAmount) < 50000
                      }
                      className={`px-6 py-2 font-semibold text-white transition-all duration-300  rounded-md ${
                        !isApprove !== Number(isAmount) < 50000
                          ? "cursor-not-allowed bg-zinc-500"
                          : "bg-black hover:bg-zinc-800 active:scale-90"
                      }`}
                      type="submit"
                    >
                      <p>
                        {isLoading ? t("common.loading") : t("Tarik Saldo")}
                      </p>
                    </button>
                  ) : (
                    <button
                      disabled={true}
                      className={`px-6 py-2 font-semibold text-white transition-all duration-300 cursor-not-allowed bg-zinc-500 rounded-md`}
                      type="button"
                    >
                      <p>
                        {isLoading ? t("common.loading") : t("Tarik Saldo")}
                      </p>
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </LayoutV2>
  );
}
