function Intro({ onStart }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">

      <div className="w-[900px] rounded-3xl bg-white/10 backdrop-blur-xl p-16 border border-white/20 shadow-2xl">

        <p className="text-orange-400 font-bold tracking-[3px]">
          INTERACTIVE QUALITY EXPERIENCE
        </p>

        <h1 className="text-6xl font-black mt-5">
          ERDEMİR MÜHENDİSLİK
        </h1>

        <h2 className="text-4xl mt-3 text-orange-400">
          QUALITY EXPERIENCE
        </h2>

        <p className="text-xl mt-10 leading-10 text-slate-300">
          Her gün binlerce ton çelik üretiliyor.
          <br />
          Binlerce kaynak yapılıyor.
          <br />
          Yüzlerce ekipman monte ediliyor.
          <br /><br />

          Ama...

          <br /><br />

          Tüm bunların güvenli olduğundan kim emin oluyor?

          <br /><br />

          Bugün bunu sen deneyimleyeceksin.
        </p>

        <button
          onClick={onStart}
          className="mt-12 bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-2xl text-xl font-bold"
        >
          ▶ Deneyime Başla
        </button>

      </div>

    </div>
  );
}

export default Intro;