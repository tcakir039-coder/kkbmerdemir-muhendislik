import { useState } from "react";

const pressureTestChecks = [
  {
    id: 1,
    icon: "📦",
    title: "Test paketi hazır mı?",
    desc: "Test öncesi test paketi, izometri, weld log, NDT raporları ve punch durumu kontrol edilir.",
  },
  {
    id: 2,
    icon: "📏",
    title: "Manometre kalibrasyonu",
    desc: "Kullanılacak manometrenin kalibrasyonu, seri numarası ve ölçüm aralığı doğrulanır.",
  },
  {
    id: 3,
    icon: "💧",
    title: "Test basıncı ve test akışkanı",
    desc: "Test basıncı, test ortamı ve test akışkanı şartname / test prosedürüne göre kontrol edilir.",
  },
  {
    id: 4,
    icon: "⏱️",
    title: "Bekleme süresi",
    desc: "Basınç altında bekleme süresi ve gözlem süresi test prosedürüne göre uygulanır.",
  },
  {
    id: 5,
    icon: "🔍",
    title: "Kaçak kontrolü",
    desc: "Flanş, kaynak, vana ve bağlantı noktalarında kaçak olup olmadığı kontrol edilir.",
  },
];

function Mission12({ playerName, onNext }) {
  const [selectedCards, setSelectedCards] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function toggleCard(id) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  }

  function checkDecision() {
    const requiredIds = [1, 2, 3, 4, 5];

    const missingCards = pressureTestChecks.filter(
      (card) => requiredIds.includes(card.id) && !selectedCards.includes(card.id)
    );

    if (missingCards.length === 0) {
      setFeedback({
        type: "success",
        title: "Basınç testi kontrolü uygun",
        message:
          "Test paketi, manometre kalibrasyonu, test basıncı, bekleme süresi ve kaçak kontrolü doğrulandı. Test kontrollü şekilde gerçekleştirilebilir.",
        missing: [],
      });
    } else {
      setFeedback({
        type: "warning",
        title: "Basınç testi kontrolü eksik",
        message:
          "Basınç testi öncesi kritik kontroller tamamlanmadan test yapılması; güvenlik riski, hatalı test sonucu, kaçak tespiti eksikliği ve test tekrarına neden olabilir.",
        missing: missingCards,
      });
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-orange-400 font-bold tracking-[3px]">
              ERDEMİR MÜHENDİSLİK • QUALITY EXPERIENCE
            </p>
            <h1 className="text-4xl lg:text-5xl font-black mt-2">
              15:45 • Basınç Testi
            </h1>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/20 px-6 py-4">
            <p className="text-sm text-slate-400">Kalite Güven Endeksi</p>
            <div className="mt-2 h-3 w-52 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-orange-500"
                style={{ width: `${Math.min(selectedCards.length * 20, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
              <div className="flex items-start gap-5">
                <div className="text-5xl">📞</div>
                <div>
                  <p className="text-orange-400 font-bold tracking-[2px]">
                    TEST ÇAĞRISI
                  </p>
                  <h2 className="text-3xl font-black mt-3">
                    Hat basınç testine hazır, {playerName}
                  </h2>

                  <div className="mt-6 space-y-3 text-xl leading-9 text-slate-300">
                    <p>“Utility hattının kaynak ve NDT kontrolleri tamamlandı.”</p>
                    <p>“Test ekibi basınç testi için hazırlık yapıyor.”</p>
                    <p>“Test başlamadan önce test paketi ve saha şartlarını doğrulayınız.”</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
              <div className="h-64 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl">💧</div>
                  <p className="mt-4 text-slate-300 font-bold">
                    Basınç testi saha alanı
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    Buraya gerçek test düzeneği, manometre ve hat fotoğrafı eklenecek.
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Test Paketi</p>
                  <p className="font-bold text-lg">TP-UTL-205</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Test Basıncı</p>
                  <p className="font-bold text-lg">6 bar</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Manometre</p>
                  <p className="font-bold text-lg">0–10 bar</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Durum</p>
                  <p className="font-bold text-lg text-orange-300">
                    Test öncesi kontrol
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-orange-500/10 border border-orange-400/40 p-6">
              <h3 className="text-2xl font-black text-orange-300">
                Kalite Notu
              </h3>
              <p className="mt-3 text-slate-200 leading-8">
                Basınç testi sadece basınç vermek değildir. Test paketi, manometre,
                test basıncı, bekleme süresi ve kaçak kontrolü doğru yönetilmezse test
                sonucu güvenilir kabul edilmez.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black">Basınç Testi Kontrol Masası</h2>
                <p className="mt-2 text-slate-400">
                  Test başlamadan önce doğrulayacağın kontrol adımlarını seç.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 border border-slate-700 px-5 py-3 text-center">
                <p className="text-3xl font-black text-orange-400">
                  {selectedCards.length}
                </p>
                <p className="text-xs text-slate-400">seçim</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4">
              {pressureTestChecks.map((card) => {
                const isSelected = selectedCards.includes(card.id);

                return (
                  <button
                    key={card.id}
                    onClick={() => toggleCard(card.id)}
                    className={`text-left rounded-2xl p-5 border-2 transition hover:scale-[1.01] ${
                      isSelected
                        ? "bg-orange-500 text-white border-orange-300 shadow-xl shadow-orange-500/20"
                        : "bg-white text-slate-900 border-white hover:border-orange-400"
                    }`}
                  >
                    <div className="flex gap-4">
                      <div className="text-4xl">{card.icon}</div>
                      <div>
                        <h3 className="text-xl font-black">{card.title}</h3>
                        <p
                          className={`mt-2 text-sm leading-6 ${
                            isSelected ? "text-orange-50" : "text-slate-600"
                          }`}
                        >
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={checkDecision}
              className="mt-8 w-full rounded-2xl bg-orange-500 hover:bg-orange-600 transition px-6 py-5 text-xl font-black shadow-xl shadow-orange-500/25"
            >
              Basınç Testi Uygunluğunu Değerlendir
            </button>

            {feedback && (
              <div
                className={`mt-6 rounded-2xl border p-6 leading-8 ${
                  feedback.type === "success"
                    ? "bg-green-500/15 border-green-400/50 text-green-100"
                    : "bg-orange-500/15 border-orange-400/50 text-orange-100"
                }`}
              >
                <h3 className="text-2xl font-black mb-3">{feedback.title}</h3>
                <p>{feedback.message}</p>

                {feedback.missing.length > 0 && (
                  <div className="mt-5">
                    <p className="font-bold">
                      Eksik bırakılan kritik kontroller:
                    </p>
                    <ul className="mt-2 list-disc list-inside">
                      {feedback.missing.map((item) => (
                        <li key={item.id}>{item.title}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {feedback?.type === "success" && (
              <button
                onClick={onNext}
                className="mt-6 w-full rounded-2xl bg-green-500 hover:bg-green-600 transition px-6 py-5 text-xl font-black shadow-xl shadow-green-500/25"
              >
                Sonraki Göreve Geç →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mission12;