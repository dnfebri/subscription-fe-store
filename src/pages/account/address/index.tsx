import React, { useEffect, useState } from "react";
import { LayoutDashboardV2, LayoutV2 } from "@/components/layout";
import { LoadingLoadData } from "@/components/loading";
import { ROUTES } from "@/constant/routes";
import { ApiAxios } from "@/helpers/axios";
import { useLayout } from "@/hooks/layouts";
import { useQuery } from "@/hooks/query";
import Link from "next/link";
import { useRouter } from "next/router";
import { BsTrash3 } from "react-icons/bs";
import { IAddress } from "@/types";

export default function Address() {
  const router = useRouter();
  const { setIsIdAddress } = useQuery();
  const { setIsSuccess, setIsError, setIsMessage } = useLayout();
  const [isLoading, setIsloading] = useState<boolean>(false);
  const [isAddresses, setAddresses] = useState<IAddress[]>([]);
  const getAddress = async () => {
    setIsloading(true);
    try {
      const respont = await ApiAxios.get(`/address`);
      const data = await respont.data.data;
      setAddresses(data);
      setIsloading(false);
    } catch (error) {
      console.log("getAddress", error);
      setIsloading(false);
    }
  };

  const handleEdit = (el: string) => {
    setIsIdAddress(el);
    router.push(ROUTES.ADDRESS_EDIT);
  };

  const handleDelete = async (e: { id: number; name: string }) => {
    const { id, name } = e;
    const confr = confirm(`apakah anda ingin menghapus alamat ${name} ?`);
    if (!confr) return;
    try {
      const response = await ApiAxios.delete(`/address/${id}`);
      const data = response.data;
      setIsSuccess(true);
      setIsMessage(`Alamat ${name} berhasil dihapus`);
      getAddress();
    } catch (error: any) {
      console.log("he=andleDelet", error.response);
      setIsError(true);
      setIsMessage(error.response.message);
    }
  };

  const handleSetAddressDefault = async (data: IAddress) => {
    const { id, destination, name, phone, receiver } = data;
    try {
      await ApiAxios.patch(`/address/${id}`, {
        address: destination.address,
        area_id: destination.area_id,
        direction: destination.direction,
        lat: destination.lat,
        lng: destination.lng,
        name,
        phone,
        receiver,
        is_default: true,
      });
      setIsSuccess(true);
      setIsMessage("Success");
      getAddress();
    } catch (error) {
      console.log(error);
      setIsError(true);
      setIsMessage("error");
    }
  };

  useEffect(() => {
    getAddress();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <LayoutV2 auth>
      <LayoutDashboardV2>
        <div className="mx-auto w-full max-w-[320px] sm:max-w-max lg:max-w-full rounded-lg shadow-lg p-4">
          <div className="justify-between px-3 py-2 md:flex">
            <div className="pb-2 min-w-max">
              <h3 className="text-xl font-bold">Alamat</h3>
            </div>
            <div className="mt-4 min-w-max md:mt-0">
              <Link href={ROUTES.ADDRESS_ADD}>
                <button className="w-full px-6 py-2 font-semibold text-center transition-all duration-300 border border-black rounded-md dark:border-white hover:bg-zinc-100 hover:text-zinc-900">
                  Tambah Alamat Baru
                </button>
              </Link>
            </div>
          </div>
          {isLoading ? (
            <>
              <LoadingLoadData />
            </>
          ) : isAddresses.length <= 0 ? (
            <div className="my-3 text-xl font-bold text-center">
              Belum ada Alamat yang di tambahakan
            </div>
          ) : (
            isAddresses.map((item, idx) => (
              <div key={idx} className="my-4">
                <div className="relative items-center p-4 overflow-hidden border rounded-lg md:flex">
                  {item.is_default && (
                    <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand" />
                  )}
                  <div className="grid w-full gap-3">
                    <p>
                      <span className="font-bold">{item.name}</span> -{" "}
                      {item.receiver}
                    </p>
                    <p>
                      {item.destination.direction}, {item.destination.address}
                      {", "}
                      {item.destination.area_name}
                      {", "}
                      {item.destination.suburb_name}
                      {", "}
                      {item.destination.city_name}
                      {", "}
                      {item.destination.province_name}
                      {", "}
                      {item.destination.postcode},{" "}
                      {item.destination.country_name}
                    </p>
                    <div className="flex items-center gap-8">
                      <button
                        className="transition-all duration-300 text-brand hover:text-yellow-500"
                        onClick={() => handleEdit(item.id.toString())}
                      >
                        Ubah Alamat
                      </button>
                      {item.is_default ? null : (
                        <button
                          className="text-xl text-red-400 transition-all duration-300 hover:text-red-500"
                          onClick={() =>
                            handleDelete({ id: item.id, name: item.name })
                          }
                        >
                          <BsTrash3 />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mx-auto my-4 w-full max-w-[15rem] flex justify-center items-center">
                    {item.is_default ? (
                      <button className="px-10 py-3 transition-all duration-300 border border-brand hover:bg-brand-muted/20 text-brand">
                        Alamat Utama
                      </button>
                    ) : (
                      <button
                        className="px-4 py-3 transition-all duration-300 bg-black hover:bg-brand-muted text-brand"
                        onClick={() => {
                          handleSetAddressDefault(item);
                        }}
                      >
                        Jadikan Alamat Utama
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </LayoutDashboardV2>
    </LayoutV2>
  );
}
