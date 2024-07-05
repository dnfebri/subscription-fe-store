import { IconBack } from "@/components/icons";
import { InputModel1, TInputForm } from "@/components/input";
import { ApiAxios } from "@/helpers/axios";
import { useLayout } from "@/hooks/layouts";
import { t } from "i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { ChangeEvent, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function NewPassword() {
  const router = useRouter();
  const { setIsSuccess, setIsMessage, setIsError } = useLayout();
  const [isLoading, setIsLoading] = useState(false);
  const [showPasswd, setShowPasswd] = useState(false);
  const [showPasswdKonfr, setShowPasswdKonfr] = useState(false);
  const [isKonfrmPassword, setIsKonfrmPassword] = useState<boolean>();
  const [inputs, setInputs] = useState<TInputForm>({});
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setInputs(values => ({ ...values, [name]: value }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isKonfrmPassword) {
      setIsError(true);
      setIsMessage("Password not Match");
      return;
    }
    setIsLoading(true);
    try {
      await ApiAxios.post(`/auth/user/reset/password`, {
        password: inputs.password,
        hash: localStorage.getItem("hashPhone"),
        otp: localStorage.getItem("otp"),
      });
      localStorage.removeItem("hashPhone");
      localStorage.removeItem("otp");
      setIsSuccess(true);
      setIsMessage("Password Berhasil di rubah");
      setIsLoading(false);
      router.push("/login");
    } catch (error: any) {
      console.log("err catch", error);
      const err = error.response.data;
      const valErr: any = [...Object.values(err)];
      setIsError(true);
      setIsMessage(valErr[1]);
    }
  };

  const handleShowPasswd = () => {
    setShowPasswd(!showPasswd);
  };
  const handleShowPasswdKonfr = () => {
    setShowPasswdKonfr(!showPasswdKonfr);
  };

  const handleKonfrPassword = () => {
    setIsKonfrmPassword(inputs.password === inputs.konfrmPassword);
  };
  return (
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
            {t("pages.createNewPassword.title")}
          </h3>
          <p>{t("pages.createNewPassword.subtitle")}</p>
          <form onSubmit={handleSubmit}>
            <InputModel1
              label={t(`${"pages.createNewPassword.password"}`)}
              type={showPasswd ? "text" : "password"}
              name="password"
              id="password"
              value={inputs.password || ""}
              onChange={handleChange}
            >
              <div className="absolute top-0 bottom-0 flex items-center right-3">
                <button type="button" onClick={handleShowPasswd}>
                  {showPasswd ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
                </button>
              </div>
            </InputModel1>
            <InputModel1
              label={t(`${"pages.createNewPassword.confrPassword"}`)}
              type={showPasswdKonfr ? "text" : "password"}
              name="konfrmPassword"
              id="konfrmPassword"
              value={inputs.konfrmPassword || ""}
              onChange={handleChange}
              onKeyUp={e => handleKonfrPassword()}
            >
              {!isKonfrmPassword && inputs.konfrmPassword && (
                <span className="text-xs text-red-500">Password not Match</span>
              )}
              <div className="absolute top-0 bottom-0 flex items-center right-3">
                <button type="button" onClick={handleShowPasswdKonfr}>
                  {showPasswdKonfr ? (
                    <AiOutlineEye />
                  ) : (
                    <AiOutlineEyeInvisible />
                  )}
                </button>
              </div>
            </InputModel1>
            <div className="my-5">
              <button
                className="w-full px-6 py-2 font-semibold text-white transition-all duration-300 bg-black rounded-md hover:bg-zinc-800"
                type="submit"
                disabled={isLoading}
              >
                <p>{isLoading ? t("common.loading") : t("common.update")}</p>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
