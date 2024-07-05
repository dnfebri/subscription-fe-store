import { BackgroundImageRegister } from "@/components/background";
import { FormVerifUser } from "@/components/form";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { t } from "i18next";
import React from "react";

export default function VerificationUser() {
  return (
    <AuthLayout>
      <div className="relative flex w-full gap-4 px-2 justify-evenly">
        <div className="hidden max-w-lg md:block">
          <BackgroundImageRegister />
          <div className="grid gap-3 my-8">
            <h3 className="text-xl font-bold text-center">
              {t("pages.verifcation.user.title")}
            </h3>
            <p className="text-sm text-center">
              {t("pages.verifcation.user.subtitle")}
            </p>
          </div>
        </div>
        <div className="w-full max-w-md p-6 rounded-lg shadow-2xl">
          <div className="md:hidden">
            <div className="grid gap-3 my-8">
              <h3 className="text-xl font-bold text-center">
                {t("pages.verifcation.user.title")}
              </h3>
              <p className="text-sm text-center">
                {t("pages.verifcation.user.subtitle")}
              </p>
            </div>
            <BackgroundImageRegister />
          </div>
          <div className="z-10 grid w-full gap-3">
            <div className="grid max-w-xs gap-3 mx-auto">
              <h3 className="text-xl font-bold text-center">
                {t("pages.verifcation.user.form.title")}
              </h3>
              <p className="text-sm text-center">
                {t("pages.verifcation.user.form.subtitle")}
              </p>
            </div>
            <FormVerifUser />
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
