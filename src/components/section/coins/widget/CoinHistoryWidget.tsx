import { CardList } from "@/components/card";
import { DateFormatFull } from "@/helpers/common";
import React from "react";

export type TCoinHistoryWidgetProps = {
  id: 3;
  reference: string;
  amount: number;
  before: number;
  after: number;
  description: string;
  audit_trail: {
    created_at: string;
    updated_at: string;
  };
};

export const CoinHistoryWidget = (props: { data: TCoinHistoryWidgetProps }) => {
  const { after, amount, audit_trail, before, description, id, reference } =
    props.data;
  return (
    <CardList variant="flex" className="items-center justify-between">
      <div className="">
        <p className="text-lg">{description}</p>
        <p className="text-xs text-brand-muted">
          {/* {FormatDate(audit_trail.created_at).split(", ")[1]} */}
          {DateFormatFull(audit_trail.created_at)}
        </p>
      </div>
      <p className="text-right text-yellow">
        {before < after ? "+" : "-"}
        {amount} COIN
      </p>
    </CardList>
  );
};
