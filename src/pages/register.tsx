import React, { useEffect, useState } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { t } from "i18next";
import { BackgroundImageRegister } from "@/components/background";
import { FormRegister } from "@/components/form";
import { useRouter } from "next/router";
import { getCookie } from "cookies-next";
import Link from "next/link";
import { ROUTES } from "@/constant/routes";

export default function Register() {
  const router = useRouter();

  const tokenStorage = getCookie("_MToken");
  useEffect(() => {
    if (tokenStorage) {
      router.push("/");
    }
  }, [tokenStorage, router]);
  return (
    <AuthLayout>
      <div className="relative flex w-full gap-4 px-2 justify-evenly">
        <div className="hidden max-w-lg md:block">
          <BackgroundImageRegister />
          <div className="grid gap-3 my-8">
            <h3 className="text-xl font-bold text-center">
              {t("pages.register.title")}
            </h3>
            <p className="text-sm text-center">
              {t("pages.register.subtitle")}
            </p>
          </div>
        </div>
        <div className="max-w-md p-6 rounded-lg shadow-2xl">
          <div className="z-10 grid gap-3">
            <h3 className="text-xl font-bold text-center">
              {t("pages.register.now")}
            </h3>
            <div className="grid h-10 grid-cols-2 font-extrabold rounded-md outline outline-1 outline-gray-400 place-items-center">
              <Link
                href={ROUTES.LOGIN}
                className="grid items-center w-full h-full text-white transition-all duration-300 rounded-md shadow-lg bg-gradient-to-br from-brand-muted to-brand group"
              >
                <p className="text-center transition-all duration-300 group-hover:scale-110 group-hover:text-black">
                  Masuk
                </p>
              </Link>
              <div>
                <p>Daftar</p>
              </div>
            </div>
            <p className="text-sm text-center">
              {t("pages.register.subtitleForm")}
            </p>
            <FormRegister />
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
