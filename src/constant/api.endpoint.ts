export const DOMAIN_API = {
  magner: process.env.NEXT_PUBLIC_API_APP,
};

export const ENDPOINT = {
  activeStore: "/is-active",
  balance: {
    DEFAULT: "/balance",
    commission: "/balance/commission",
    commissionSummary: "/balance/commission",
    withdraw: "/balance/withdraw",
  },
  user: {
    ip: "/user/ip",
    referral: "/user/referral",
    referralCheck: "/user/referral/check",
    countCart: "/user/count-cart",
  },
  cart: {
    DEFAULT: "/carts",
    buyAgain: "/carts/buy-again",
    toggle: "/carts/toggle",
    selected: "/carts/selected",
  },
  filterComponent: {
    brand: "/filters-component/brands",
    category: "/filters-component/category",
  },
  products: {
    DEFAULT: "/products",
  },
  flashSale: {
    DEFAULT: "/flash-sale",
  },
  authUser: {
    register: "/auth/user/register",
    registerCheck: "/auth/user/register/check",
  },
  coinRewardsCategory: {
    DEFAULT: "/coin-reward-category",
  },
  coinReedem: {
    DEFAULT: "/coin-reedem",
  },
  coin: {
    mutation: "/coin/mutation",
  },
  coinRewards: {
    DEFAULT: "/coin-rewards",
  },
};
