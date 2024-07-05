import { LayoutV2 } from "@/components/layout";
import React from "react";

export default function AboutUs() {
  return (
    <LayoutV2>
      <div className="max-w-5xl px-4 mx-auto text-justify">
        <h2 className="text-3xl font-bold text-center">Tentang Kami</h2>
        <div className="grid gap-4 my-8">
          <p className="indent-10">
            PT Magner International Group bergerak dalam bidang produk
            pemeliharaan kendaraan dengan standard international dari kelas
            dunia dan memiliki tujuan nantinya dikembangkan ke produk perawatan
            rumah, kosmetik dan minuman
          </p>
          <div className="my-4">
            <h2 className="mb-4 text-3xl font-bold text-center">VISI</h2>
            <p className="indent-10">
              Menjadi perusahaan terkemuka di Indonesia yang memberikan
              kesempatan bagi setiap orang untuk meraih kebebasan finansial dan
              mengembangkan diri melalui produk-produk berkualitas tinggi dan
              sistem pemasaran yang inovatif.
            </p>
          </div>
          <div className="my-4">
            <h2 className="mb-4 text-3xl font-bold text-center">MISI</h2>
            <ol className="mx-2 space-y-2 list-decimal sm:mx-10">
              <li>
                Menggunakan teknologi terbaik dan inovatif untuk memudahkan
                pelanggan dan mitra bisnis kami dalam melakukan transaksi.
              </li>
              <li>
                Menghasilkan produk yang berkualitas sehingga mampu memberikan
                manfaat yang baik serta meningkatkan kepuasan dan kepercayaan
                pelanggan.{" "}
              </li>
              <li>
                Melakukan Inovasi dan serta mengembangkan produk-produk baru
                yang inovatif dan menarik bagi pelanggan sehingga mampu menjaga
                keunggulan kompetitif.
              </li>
              <li>
                Menyediakan program afiliasi marketing yang adil dan transparan
                untuk memperluas jaringan bisnis kami.
              </li>
              <li>
                Memberikan pelatihan dan dukungan yang berkualitas tinggi untuk
                membantu mitra bisnis kami meraih kesuksesan dalam bisnis
                mereka.
              </li>
              <li>
                Mengembangkan sistem keamanan yang kuat untuk melindungi data
                pelanggan dan mitra bisnis kami.
              </li>
              <li>
                Meningkatkan pengalaman pelanggan dan mitra bisnis kami dengan
                teknologi dan afiliasi marketing yang canggih.
              </li>
              <li>
                Memastikan keberlangsungan teknologi dan afiliasi marketing yang
                terus berkembang untuk menjaga keunggulan kompetitif perusahaan.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </LayoutV2>
  );
}
