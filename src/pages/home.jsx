import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="flex justify-center items-center gap-6 mt-10">
      <div className="w-72 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-b from-blue-500 to-blue-700 text-white p-6">
        <h2 className="font-bold text-lg mb-2">UI UX</h2>
        <p className="mb-4">Saya desainer UI/UX yang percaya kalau desain bagus itu bukan cuma keren dilihat, tapi juga bikin pengalaman pengguna jadi seru dan mudah. Di portofolio ini, kamu bisa lihat karya saya dalam merancang interface yang simpel, modern, dan pastinya user-friendly.</p>
      </div>

      <div className="w-72 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-b from-blue-500 to-blue-700 text-white p-6">
        <h2 className="font-bold text-lg mb-2">Web Designer</h2>
        <p className="mb-4">Saya seorang web designer yang hobi ngulik tampilan biar website nggak cuma enak dilihat tapi juga nyaman dipakai. Di portofolio ini kamu bisa lihat hasil karya saya, mulai dari desain simpel sampai yang modern, semua dengan sentuhan kreatif yang bikin beda.</p>
      </div>

      <div className="w-72 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-b from-blue-500 to-blue-700 text-white p-6">
        <h2 className="font-bold text-lg mb-2">JB Akun Game</h2>
        <p className="mb-4">saya menyediakan layanan jual-beli akun game yang aman, cepat, dan terpercaya. Dengan pengalaman dalam menangani berbagai transaksi, saya berkomitmen membantu pemain mendapatkan akun sesuai kebutuhan maupun melepas akun lama dengan cara profesional.</p>
      </div>
    </div>

    <h1 className="text-4xl font-bold font-serif mt-7 mb-3 text-center">
      RIWAYAT PENDIDIKAN
    </h1>
    <div className="flex items-center justify-center bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full ">
        <div className="bg-gradient-to-b from-blue-500 to-blue-700 text-white rounded-lg p-6 text-center shadow-md">
          <h2 className="text-xl font-bold">SD</h2>
          <p>SDN Kemantrenrejo 1</p>
        </div>
        <div className="bg-gradient-to-b from-blue-500 to-blue-700 text-white rounded-lg p-6 text-center shadow-md">
          <h2 className="text-xl font-bold">SMP</h2>
          <p>SMPN Al - Yasini</p>
        </div>
        <div className="bg-gradient-to-b from-blue-500 to-blue-700 text-white rounded-lg p-6 text-center shadow-md">
          <h2 className="text-xl font-bold">SMK</h2>
          <p>SMKN 1 Purwosari</p>
        </div>
      </div>
    </div>
    </>
  );
}