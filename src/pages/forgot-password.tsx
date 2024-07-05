import { IconBack } from "@/components/icons";
import { InputModel1, TInputForm } from "@/components/input";
import { ApiAxios } from "@/helpers/axios";
import { useAuth } from "@/hooks/auth";
import { useLayout } from "@/hooks/layouts";
import { t } from "i18next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { ChangeEvent, useState } from "react";

export default function ForgotPassword() {
  const router = useRouter();
  const { setIsPhone } = useAuth();
  const { setIsSuccess, setIsMessage, setIsError } = useLayout();
  const [isLoading, setIsLoading] = useState(false);
  const [inputs, setInputs] = useState<TInputForm>({});
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setInputs(values => ({ ...values, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const respont = await ApiAxios.post("/auth/user/forgot/password", inputs);
      const data = await respont.data;
      setIsSuccess(true);
      setIsMessage(data.message);
      setIsLoading(false);
      setInputs({});
      setIsPhone({
        verification: false,
        number: inputs.phone,
      });
      localStorage.setItem("hashPhone", data.data);
      router.push("/verification/forgot-password");
    } catch (error: any) {
      const err = error.response.data;
      if (err.status_code === 422) {
        setIsError(true);
        setIsMessage("Nomer Tidak Terdaftar");
        setIsLoading(false);
        return;
      }
      console.log("err catch", err);
      const valErr: any = [...Object.values(err)];
      setIsError(true);
      setIsMessage(valErr);
      setIsLoading(false);
    }
  };
  return (
    <React.Fragment>
      <Head>
        <meta name="robots" content="noindex" />
        <meta name="googlebot" content="noindex" />
      </Head>
      <div className="min-h-screen px-4 pt-20">
        <div className="relative mx-auto max-w-8xl">
          <div className="absolute top-0 left-0">
            <Link href={"/login"}>
              <IconBack />
            </Link>
          </div>
          <h3 className="text-2xl font-extrabold text-center">
            {t("pages.verifcation.forgotPassword.label")}
          </h3>
          <div className="max-w-sm mx-auto mt-20">
            <h3 className="my-2 text-xl font-extrabold">
              {t("pages.forgotPassword.title")}
            </h3>
            <p>{t("pages.forgotPassword.subtitle")}</p>
            <form onSubmit={handleSubmit}>
              <InputModel1
                label={t(`${"pages.forgotPassword.inputLabel"}`)}
                type="text"
                name="phone"
                id="phone"
                value={inputs.phone || ""}
                onChange={handleChange}
              />
              <div className="my-5">
                <button
                  className="w-full px-6 py-2 font-semibold text-white transition-all duration-300 bg-black rounded-md hover:bg-zinc-800"
                  type="submit"
                  disabled={isLoading}
                >
                  <p>{isLoading ? t("common.loading") : t("common.continu")}</p>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
