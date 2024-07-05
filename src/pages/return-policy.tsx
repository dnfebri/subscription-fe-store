/* eslint-disable react/no-unescaped-entities */
import { LayoutV2 } from "@/components/layout";
import React from "react";

export default function ReturnPolicy() {
  return (
    <LayoutV2>
      <div className="max-w-5xl px-4 mx-auto">
        <h2 className="text-3xl font-bold text-center">
          Kebijakan Pengembalian Barang dan Dana
        </h2>
        <div className="my-4 text-justify">
          <h5 className="mt-6 mb-2 text-lg font-bold">
            1. Permohonan untuk Pengembalian Barang/Dana
          </h5>
          <ul className="space-y-4">
            <li>
              Dengan tunduk pada syarat dan ketentuan dalam Kebijakan
              Pengembalian Dana dan Barang ini serta Syarat Layanan, Pembeli
              dapat mengajukan permohonan untuk pengembalian barang yang dibeli
              ("Barang") dan/atau pengembalian dana sebelum berakhirnya Masa
              Garansi Magnercare seperti yang tercantum dalam Syarat Layanan.
            </li>
            <li>
              Garansi Magnercare adalah layanan yang disediakan oleh Magner
              Care, atas permintaan Pengguna, untuk membantu Pengguna dalam
              menangani konflik tertentu yang mungkin timbul selama jalannya
              transaksi.
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">
            2. Permohonan untuk Pengembalian Barang dan/atau Pengembalian Dana
          </h5>
          <ul className="space-y-4">
            <li>
              <p>
                Pembeli hanya boleh mengajukan permohonan pengembalian Barang
                dan/atau pengembalian dana dalam situasi berikut:{" "}
              </p>
              <ol className="ml-6 list-decimal ">
                <li>Barang belum diterima oleh Pembeli</li>
                <li>Barang tersebut cacat dan/atau rusak saat diterima</li>
                <li>
                  Penjual telah mengirimkan Barang yang tidak sesuai dengan
                  spesifikasi yang disepakati (misalnya salah ukuran, warna,
                  dsb.) kepada Pembeli
                </li>
                <li>
                  Barang yang dikirimkan kepada Pembeli secara material berbeda
                  dari deskripsi yang diberikan oleh Magnercare dalam daftar
                  Barang
                </li>
              </ol>
            </li>
            <li>
              <p className="underline">
                Permohonan Pembeli harus dikirimkan melalui Situs.
              </p>
              Magnercare akan meninjau setiap permohonan Pembeli kasus per kasus
              dan, atas kebijakannya sendiri, menentukan apakah permohonan
              Pembeli disetujui atau tidak
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">
            3. Tidak Ada Perubahan Pikiran
          </h5>
          <ul className="space-y-4">
            <li>
              Kecuali dinyatakan dalam Kebijakan Pengembalian Dana dan Barang
              ini, Pembeli tidak boleh mengajukan permohonan pengembalian Barang
              dan/atau dana melalui Garansi Magnercare karena ia berubah
              pikiran.
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">4. Hak Penjual</h5>
          <ul className="space-y-4">
            <li>
              Ketika Magnercare menerima permohonan dari Pembeli untuk
              pengembalian Barang dan/atau pengembalian dana, Magnercare akan
              melakukan peninjauan dan pemeriksaan atas permohonan dari Pembeli
              untuk menentukan apakah permohonan Pembeli disetujui atau tidak.
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">
            5. Syarat Mengembalikan Barang
          </h5>
          <ul className="space-y-4">
            <li>
              Untuk menikmati pengalaman yang tidak merepotkan saat
              mengembalikan Barang, Pembeli harus memastikan bahwa Barang,
              termasuk setiap barang gratis/bawaan seperti aksesoris yang datang
              bersama dengan Barang, harus dikembalikan kepada Magnercare dalam
              kondisi yang diterima oleh Pembeli pada saat pengiriman. Kami akan
              menyarankan Pembeli untuk mengambil foto Barang pada saat
              diterima.
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">
            6. Tanggung Jawab Biaya Pengiriman Barang Yang Dikembalikan
          </h5>
          <ul className="space-y-4">
            <li>
              Dalam skenario kesalahan yang tidak terduga dari sisi Magnercare
              (yaitu produk expired atau produk yang dikirimkan ke Pembeli tidak
              sesuai pesanan), tidak termasuk dalam kesalahan dalam proses
              pengiriman yang dilakukan pihak kurir, maka Magnercare akan
              menanggung biaya pengiriman pengembalian Barang
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">7. Pengembalian Dana</h5>
          <ul className="space-y-4">
            <li>
              Uang Pembeli hanya akan dikembalikan setelah Magnercare menerima
              barang yang dikembalikan, diperiksa dan dikonfirmasi oleh Magner
              Care. Apabila Magnercare tidak menerima barang yang dikembalikan
              dalam jangka waktu yang ditentukan, maka dianggap tidak sah dan
              proses pengembalian dana dibatalkan. Pengembalian dana akan
              ditransfer ke rekening pembeli sesuai formular pengembalian
              barang.
            </li>
          </ul>

          <h5 className="mt-6 mb-2 text-lg font-bold">
            8. Keberlakuan Ketentuan
          </h5>
          <ul className="space-y-4">
            <li>
              Penjual setuju dan memahami bahwa seluruh ketentuan yang
              disebutkan di dalam Kebijakan Pengembalian Dana dan Barang ini
              berlaku untuk setiap pembeli di Magnercare.
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <p className="mt-10">Terakhir diubah : 17 Agustus 2023</p>
        </div>
      </div>
    </LayoutV2>
  );
}
