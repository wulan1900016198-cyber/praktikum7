import heroImg from "../assets/frame 3.png";

function HeroSection() {
  return (
    <section className="w-full flex flex-col md:flex-row items-center px-6 py-12 gap-8">
      
      {/* KIRI: Teks + Tombol */}
      <div className="flex-1 flex flex-col justify-center items-start">
        <h1 className="text-4xl font-bold mb-4">
          Ruang Ekspresi
        </h1>
        <p className="text-gray-600 mb-6">
          Temukan inspirasi, ekspresikan kreativitasmu, dan jadikan dunia lebih berwarna.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Mulai Sekarang
        </button>
      </div>

      {/* KANAN: Gambar utuh */}
      <div className="flex-1 flex justify-center">
        <img
          src={heroImg}
          alt="hero"
          className="w-full h-auto max-h-[500px] object-contain"
        />
      </div>

    </section>
  );
}

export default HeroSection;
