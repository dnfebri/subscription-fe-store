import { MEMBERSHIP } from "@/constant/membership";
import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  id: number;
  parentId: string;
  name: string;
  lvl: number;
  income: string;
  description: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data[]>,
) {
  const member = MEMBERSHIP;
  res.status(200).json(member);
}
