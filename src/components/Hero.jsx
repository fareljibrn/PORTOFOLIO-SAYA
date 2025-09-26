export default function Hero() {
  return (
    <section className="hero min-h-[60vh] bg-base-200 rounded-box">
      <div className="hero-content flex-col md:flex-row-reverse">
      </div>
      <div className="card card-side bg-base-100 shadow-sm">
  <figure>
    <img className="w-30"
      src="src/assets/lllllll.jpg"
      alt="Hero"/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">MOH. FAREL JIBRAN</h2>
    <p className=""
    >Saya adalah siswa kelas XI SMKN 1 Purwosari jurusan Rekayasa Perangkat Lunak (RPL). Saya memiliki minat di bidang pemrograman, pengembangan aplikasi, dan basis data, serta berkomitmen untuk terus belajar dan mengembangkan keterampilan agar siap berkarier di dunia teknologi.</p>
    <div className="card-actions justify-end">
      <a
      href="https://wa.me/6289515726625?text=Halo,%20saya%20tertarik%20dengan%20portofolio%20Anda"
      target="_blank"
    >
      <button className="btn btn-primary">Kontak</button>
    </a>
    </div>
  </div>
</div>
    </section>
  );
}