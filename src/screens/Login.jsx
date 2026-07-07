function Login({ playerName, setPlayerName, onContinue }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-8">
      <div className="w-full max-w-[720px] rounded-3xl bg-white/10 backdrop-blur-xl p-12 border border-white/20 shadow-2xl text-center">
        <p className="text-orange-400 font-bold tracking-[3px]">
          08:00 • GÜN BAŞLANGICI
        </p>

        <h1 className="text-5xl font-black mt-5">Hoş Geldiniz</h1>

        <p className="text-xl mt-8 leading-9 text-slate-300">
          Bugün bir kalite kontrol mühendisi gibi düşünecek,
          sahada verilen kararların üretim güvenliği ve kalite üzerindeki
          etkisini deneyimleyeceksiniz.
        </p>

        <div className="mt-10 text-left max-w-[460px] mx-auto">
  <label className="block mb-3 text-slate-200 font-bold text-lg">
    Ad Soyad
  </label>

  <input
    value={playerName}
    onChange={(e) => setPlayerName(e.target.value)}
    placeholder="Örn: Turgay Çakır"
    className="w-full rounded-2xl px-6 py-5 text-xl text-slate-900 bg-white border-4 border-orange-400 shadow-xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-300"
  />

  <p className="mt-3 text-sm text-slate-400">
    Deneyim sonunda bu isimle tamamlanma ekranı oluşturulacaktır.
  </p>
</div>

        <button
          onClick={onContinue}
          disabled={playerName.trim() === ""}
          className="mt-8 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition px-8 py-4 rounded-2xl text-xl font-bold"
        >
          Sahaya Başla
        </button>
      </div>
    </div>
  );
}

export default Login;