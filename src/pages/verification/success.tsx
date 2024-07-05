import { BackgroundSuccessRegistration } from "@/components/background";
import { ButtonBlack } from "@/components/button";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { t } from "i18next";
import Link from "next/link";
import React from "react";

export default function Success() {
  return (
    <AuthLayout>
      <div className="relative flex w-full gap-4 justify-evenly">
        <div className="my-24">
          <BackgroundSuccessRegistration />
          <div className="grid gap-3 my-8">
            <h3 className="text-xl font-bold text-center">
              {t("pages.verifcation.success.title")}
            </h3>
            <p className="text-sm text-center">
              {t("pages.verifcation.success.subtitle")}
            </p>
          </div>
          <div className="grid gap-3 my-8 place-content-center">
            <Link href={"/"}>
              <ButtonBlack>
                <p>{t("pages.verifcation.success.startShopping")}</p>
              </ButtonBlack>
            </Link>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
