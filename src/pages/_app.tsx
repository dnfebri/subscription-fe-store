import "@/styles/globals.css";
import "@/styles/animationSuccess.css";
import type { AppProps } from "next/app";
import i18n from "../locales";
import { appWithTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";
import { useLayout } from "@/hooks/layouts";
import { ToastContainer, toast } from "react-toastify";
import "sweetalert2/src/sweetalert2.scss";
import "react-toastify/dist/ReactToastify.css";
import "filepond/dist/filepond.min.css";
import "react-initials-avatar/lib/ReactInitialsAvatar.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";
import "@fontsource/roboto"; // Defaults to weight 400
import MetaTag from "@/components/metaTags/MetaTag";
// import "@fontsource/roboto/700.css"; // Specify weight
import "react-loading-skeleton/dist/skeleton.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ApiAxios } from "@/helpers/axios";
import { ENDPOINT } from "@/constant/api.endpoint";
import { AnimationMaintenance } from "@/components/animation";

const queryClient = new QueryClient();

const MyApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();
  if (router.locale) {
    i18n.changeLanguage(router.locale);
  }
  const {
    isSuccess,
    setIsSuccess,
    isMessage,
    setIsMessage,
    isError,
    setIsError,
  } = useLayout();
  const [isActiceStore, setIsActiceStore] = useState();
  const getIsActiveStore = async () => {
    try {
      const response = await ApiAxios.get(ENDPOINT.activeStore);
      setIsActiceStore(response.data.data);
    } catch (error) {
      console.log(error);
      setIsError(true);
      setIsMessage("Store Error");
    }
  };
  useEffect(() => {
    if (isSuccess && isMessage !== "") {
      toast.success(isMessage, {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
      });
      setIsSuccess(false);
      setIsMessage("");
    }

    if (isError && isMessage !== "") {
      toast.error(isMessage, {
        position: toast.POSITION.TOP_CENTER,
      });
      setIsError(false);
      setIsMessage("");
    }
  }, [isSuccess, setIsSuccess, isMessage, setIsMessage, isError, setIsError]);
  useEffect(() => {
    if (window.location.host === "magnercare.com") {
      window.location.assign(
        "https://bbiz.co.id" +
          window.location.pathname +
          window.location.search,
      );
    }
    getIsActiveStore();
  }, []);

  if (isActiceStore === false) {
    return (
      <div>
        <AnimationMaintenance />
      </div>
    );
  }
  return (
    <ThemeProvider enableSystem={false} attribute="class">
      <QueryClientProvider client={queryClient}>
        <MetaTag />
        <ToastContainer />
        {process.env.NEXT_PUBLIC_TESTER && (
          <>
            <div className="fixed z-50 w-40 text-center rotate-45 -right-8 xl:hidden bg-brand top-6">
              <p className="font-bold tracking-widest text-red-500">TESTER</p>
            </div>
            <div className="fixed z-50 hidden w-64 py-1 text-center -rotate-45 xl:block -right-14 bg-brand bottom-12">
              <p className="text-xl font-bold tracking-widest text-red-500">
                TESTER
              </p>
            </div>
          </>
        )}
        {process.env.NEXT_PUBLIC_APP_WEB === "development" && (
          <ReactQueryDevtools
            buttonPosition="bottom-left"
            position="left"
            initialIsOpen={false}
          />
        )}
        <Component {...pageProps} />
        <SpeedInsights />
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default appWithTranslation(MyApp);
