import React, { useEffect } from "react";
import { t } from "i18next";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { BackgroundImageLogin } from "@/components/background";
import { FormLogin } from "@/components/form";
import { useRouter } from "next/router";
import { getCookie } from "cookies-next";
import Link from "next/link";
import { ROUTES } from "@/constant/routes";

export default function Login() {
  const router = useRouter();
  const { path } = router.query;

  const tokenStorage = getCookie("_MToken");
  useEffect(() => {
    if (tokenStorage) {
      if (path) {
        router.push(path as string);
        return;
      }
      router.push("/");
    }
  }, [tokenStorage, router, path]);
  return (
    <AuthLayout>
      <div className="relative min-h-[35rem] mx-2">
        <div className="hidden sm:block">
          <BackgroundImageLogin />
        </div>
        <div className="relative top-0 left-0 right-0 z-0 max-w-md p-6 mx-auto bg-white rounded-lg shadow-2xl dark:bg-dark-components sm:absolute">
          <div className="absolute -z-10 sm:hidden opacity-70">
            <BackgroundImageLogin />
          </div>
          <div className="z-10 grid gap-3">
            <h3 className="text-xl font-bold text-center">
              {t("pages.login.label")}
            </h3>
            <div className="grid h-10 grid-cols-2 font-extrabold rounded-md outline outline-1 outline-gray-400 place-items-center">
              <div>
                <p>Masuk</p>
              </div>
              <Link
                href={ROUTES.REGISTER}
                className="grid items-center w-full h-full text-white transition-all duration-300 rounded-md shadow-lg bg-gradient-to-br from-brand-muted to-brand group"
              >
                <p className="text-center transition-all duration-300 group-hover:scale-110 group-hover:text-black">
                  Daftar
                </p>
              </Link>
            </div>
            <p className="text-sm text-center">{t("pages.login.subtitle")}</p>
            <FormLogin />
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
