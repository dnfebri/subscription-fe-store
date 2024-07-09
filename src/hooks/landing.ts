import { create } from "zustand";

type TLanding = {
  nameStore: string;
  meta_icon: string | null;
  logo_url: string | null;
  url_store: string;
  is_active: boolean;
  activated_time: string;
  expired_time: string;
  contact_us: object | null;
  social_media: object | null;
};

const landingStore = create<TLanding>(() => ({
  nameStore: "",
  meta_icon: null,
  logo_url: "assets/defaults/logo_default.png",
  url_store: "",
  is_active: false,
  activated_time: "",
  expired_time: "",
  contact_us: null,
  social_media: null,
}));

export const useLanding = () => {
  const { ...landing } = landingStore(e => e);
  const setLanding = (landing: TLanding) => {
    const logo_url = landing.logo_url ?? "assets/defaults/logo_default.png";
    landingStore.setState({ ...landing, logo_url });
  };
  return { ...landing, setLanding };
};
