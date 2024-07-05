import { ApiAxios } from "@/helpers/axios";
import { IProducts } from "@/types";
import React, { useEffect, useState } from "react";
import useSWR from "swr";

export default function ProductFetcher() {
  const [isProducts, setIsProducts] = useState<IProducts[]>([]);
  const fetcher = async () => {
    const response = await ApiAxios.get(`/products?page=1&limit=100`);
    return response.data.data;
  };

  const { data } = useSWR("prosucts", fetcher);
  useEffect(() => {
    setIsProducts(data);
  }, [data]);
  return (
    <div>
      <p>ProductFetcher</p>
      <div>
        {isProducts?.map((item, idx) => (
          <p key={idx}>
            {item.name} - {item.price}
          </p>
        ))}
      </div>
    </div>
  );
}
