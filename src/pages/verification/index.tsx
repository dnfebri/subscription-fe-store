import { ButtonBlack } from "@/components/button";
import { IconBack } from "@/components/icons";
import { TInputForm } from "@/components/input";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useAuth } from "@/hooks/auth";
import { useLayout } from "@/hooks/layouts";
import { deleteCookie, setCookie } from "cookies-next";
import { t } from "i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import React, {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

export default function Verification() {
  const router = useRouter();
  const { isPhone } = useAuth();
  const { setIsError, setIsSuccess, setIsMessage } = useLayout();
  const [inputs, setInputs] = useState<TInputForm>({});
  const [isCountdown, setIsCountdown] = useState(30);
  const timeId: any = useRef();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { number, verification } = isPhone;
  const submitRef = useRef<HTMLFormElement | null>(null);
  const [isHashPhone, setIsHashPhone] = useState<string>();

  useEffect(() => {
    timeId.current = setInterval(() => {
      setIsCountdown(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timeId.current);
  }, []);

  useEffect(() => {
    setIsHashPhone(localStorage.getItem("hashPhone") as string);
    if (isCountdown <= 0) {
      clearInterval(timeId.current);
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [isCountdown]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    if (name === "otp") {
      if (value.length <= 6) {
        setInputs(values => ({ ...values, [name]: value }));
      }
    }
  };

  const handleResending = async () => {
    setIsCountdown(30);
    try {
      const response = await ApiAxios.post(`/auth/user/confirm/resend`, {
        hash: isHashPhone,
      });
      const data = await response.data;
      localStorage.setItem("hashPhone", data.data);
      setIsSuccess(true);
      setIsMessage(data.message);
    } catch (error: any) {
      console.log("error catch", error);
      setIsError(true);
      setIsMessage(error.response.data.message);
      // router.push("/register");
    }
    timeId.current = setInterval(() => {
      setIsCountdown(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timeId.current);
  };

  const handleSubmit = async (el: FormEvent<HTMLFormElement>) => {
    el.preventDefault();
    try {
      const response = await ApiAxios.post(`/auth/user/confirm`, {
        hash: isHashPhone,
        otp: inputs.otp,
      });
      const data = await response.data.data;
      setCookie("_MToken", data.token);
      setIsSuccess(true);
      setIsMessage("Aktivasi Successfully");
      deleteCookie("_ref_code");
      localStorage.removeItem("hashPhone");
      router.push("/");
      // router.reload();
    } catch (error: any) {
      console.log(error);
      setIsError(true);
      setIsMessage("Error verification");
    }
  };

  return (
    <div className="min-h-screen px-4 pt-20">
      <div className="relative mx-auto max-w-8xl">
        <div className="absolute top-0 left-0">
          <Link href={ROUTES.LOGIN}>
            <IconBack />
          </Link>
        </div>
        <h3 className="text-2xl font-extrabold text-center">
          {t("pages.verifcation.label")}
        </h3>
        <div className="max-w-sm mx-auto mt-20 text-center">
          <h3 className="my-2 text-xl font-extrabold text-center">
            {t("pages.verifcation.title")}
          </h3>
          <p>
            {t("pages.verifcation.subtitle")} {number}
          </p>
          <form
            onSubmit={handleSubmit}
            ref={submitRef}
            className="flex items-end"
          >
            <input
              ref={inputRef}
              type="text"
              className="w-full py-1 mt-4 text-3xl font-bold text-center bg-transparent border-b outline-none border-b-brand focus:border-yellow-400"
              name="otp"
              value={inputs.otp || ""}
              onChange={handleChange}
            />
            <ButtonBlack type="submit" className="max-h-9">
              {t("common.submit")}
            </ButtonBlack>
          </form>
          <div className="my-8 text-sm">
            <div className="flex justify-center gap-1">
              {isCountdown <= 0 ? (
                <button
                  className="text-lg font-bold transition-all duration-300 hover:text-brand"
                  onClick={handleResending}
                >
                  {t("common.resending")}
                </button>
              ) : (
                <p>
                  {t("pages.verifcation.wait")}
                  <span className="mx-1 font-bold">
                    {isCountdown} {" Detik"}
                  </span>
                  {t("pages.verifcation.for")}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
