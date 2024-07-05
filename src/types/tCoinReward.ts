import { TDate_at } from "./tOrder";

export type TCoinRewardList = {
  id: number;
  thumbnail: string;
  banner: string;
  name: string;
  term_and_condition: string;
  minimum_coin: number;
  item_remaining: number;
  description: string;
  expired_at: string | null;
  is_active: boolean;
  audit_trail: TDate_at;
  status?: string;
};

export type TCoinRedeem = {
  id: number;
  reedem_code: string;
  status: string;
  file: string | null;
  audit_trail: TDate_at;
  coin_reward: TCoinRewardList;
};
