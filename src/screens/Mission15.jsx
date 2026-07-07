import { useState } from "react";

const finalChecks = [
  {
    id: 1,
    icon: "📦",
    title: "Test paketi tamamlandı mı?",
    desc: "Test paketi ve kalite kayıtlarının eksiksiz olduğu doğrulanır.",
  },
  {
    id: 2,
    icon: "✅",
    title: "Punch / NCR kapanışları",
    desc: "Açık punch veya kapanmamış NCR bulunmadığı kontrol edilir.",
  },
  {
    id: 3,
    icon: "📄",
    title: "Final kalite dosyası",
    desc: "Sertifikalar, raporlar, NDT kayıtları, test raporları ve boya kayıtları dosyalanır.",
  },
  {
    id: 4,
    icon: "👁️",
    title: "Final saha kontrolü",
    desc: "Saha walkdown yapılarak fiziksel durum ile doküman uygunluğu karşılaştırılır.",
  },
  {
    id: 5,
    icon: "🏁",
    title: "Final kabul onayı",
    desc: "Tüm kalite kontroller tamamlandıktan sonra final kabul kararı verilir.",
  },
];

function Mission15({ playerName }) {
  const [selectedCards, setSelectedCards] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function toggleCard(id) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  }

  function finishProject() {
    const requiredIds = [1, 2, 3, 4, 5];

    const missingCards = finalChecks.filter(
      (card) => requiredIds.includes(card.id) && !selectedCards.includes(card.id)
    );

    if (missingCards.length === 0) {
      setFeedback({
        type: "success",
        title: "Proje başarıyla tamamlandı",
        message:
          "Tüm kalite kontrol adımları tamamlandı. Final dosya, saha kontrolü, punch/NCR kapanışları ve test paketi uygun. Proje kalite açısından teslim edilebilir.",
        missing: [],
      });
    } else {
      setFeedback({
        type: "warning",
        title: "Final kabul için eksikler var",
        message:
          "Final kabul öncesi tüm kalite kayıtları, saha kontrolleri ve kapanışlar tamamlanmalıdır. Eksik kayıtla proje teslim edilmemelidir.",
        missing: missingCards,
      });
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-6">
          <p className="text-orange-400 font-bold tracking-[3px]">
            ERDEMİR MÜHENDİSLİK • QUALITY EXPERIENCE
          </p>

          <h1 className="text-4xl lg:text-5xl font-black mt-2">
            17:00 • Proje Teslimi & Final Kabul
          </h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
              <div className="flex items-start gap-5">
                <div className="text-5xl">🏁</div>
                <div>
                  <p className="text-orange-400 font-bold tracking-[2px]">
                    GÜN SONU DEĞERLENDİRMESİ
                  </p>

                  <h2 className="text-3xl font-black mt-3">
                    Son kontrol zamanı, {playerName}
                  </h2>

                  <div className="mt-6 space-y-3 text-xl leading-9 text-slate-300">
                    <p>“Utility hattı imalat, muayene, test ve boya süreçlerini tamamladı.”</p>
                    <p>“Final kabul öncesi kalite dosyası ve saha uygunluğu kontrol edilmeli.”</p>
                    <p>“Projenin kalite açısından teslim edilebilir olup olmadığına karar veriniz.”</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
              <div className="h-72 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl">🏭</div>
                  <p className="mt-4 text-slate-300 font-bold">
                    Final saha ve kalite dosyası alanı
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    Buraya proje final saha fotoğrafı ve MRB / final dosya görselleri eklenecek.
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Toplam Görev</p>
                  <p className="font-bold text-lg">15 / 15</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Proje</p>
                  <p className="font-bold text-lg">Utility Line QA/QC</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Kalite Seviyesi</p>
                  <p className="font-bold text-lg text-orange-300">
                    Final Kontrol
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Durum</p>
                  <p className="font-bold text-lg text-orange-300">
                    Teslim öncesi
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-orange-500/10 border border-orange-400/40 p-6">
              <h3 className="text-2xl font-black text-orange-300">
                Kalite Notu
              </h3>
              <p className="mt-3 text-slate-200 leading-8">
                Kalite yalnızca son kontrolde sağlanmaz. İmalatçı yeterliliğinden
                final dosyaya kadar her aşamada doğru karar verilerek inşa edilir.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
            {!feedback?.type && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-black">Final Kabul Masası</h2>
                    <p className="mt-2 text-slate-400">
                      Proje teslimi öncesi son kontrol maddelerini seç.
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
                  {finalChecks.map((card) => {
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
                  onClick={finishProject}
                  className="mt-8 w-full rounded-2xl bg-orange-500 hover:bg-orange-600 transition px-6 py-5 text-xl font-black shadow-xl shadow-orange-500/25"
                >
                  Projeyi Teslim Et
                </button>
              </>
            )}

            {feedback?.type === "warning" && (
              <div className="rounded-2xl border p-6 leading-8 bg-orange-500/15 border-orange-400/50 text-orange-100">
                <h3 className="text-2xl font-black mb-3">{feedback.title}</h3>
                <p>{feedback.message}</p>

                <div className="mt-5">
                  <p className="font-bold">Eksik bırakılan kritik kontroller:</p>
                  <ul className="mt-2 list-disc list-inside">
                    {feedback.missing.map((item) => (
                      <li key={item.id}>{item.title}</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setFeedback(null)}
                  className="mt-6 w-full rounded-2xl bg-orange-500 hover:bg-orange-600 transition px-6 py-5 text-xl font-black"
                >
                  Eksikleri Tamamla
                </button>
              </div>
            )}

            {feedback?.type === "success" && (
              <div className="rounded-3xl bg-green-500/15 border border-green-400/50 p-8 text-center shadow-2xl">
                <div className="text-8xl">🏆</div>

                <p className="mt-6 text-green-300 font-bold tracking-[3px]">
                  QUALITY ENGINEER SIMULATOR
                </p>

                <h2 className="text-5xl font-black mt-4">
                  Tebrikler {playerName}
                </h2>

                <p className="mt-6 text-2xl font-bold text-green-100">
                  Proje başarıyla tamamlandı.
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-green-200">Toplam Görev</p>
                    <p className="text-3xl font-black">15 / 15</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-green-200">Kalite Güven Endeksi</p>
                    <p className="text-3xl font-black">%100</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-green-200">Seviye</p>
                    <p className="text-3xl font-black">MASTER</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-green-200">Rozet</p>
                    <p className="text-3xl font-black">QA/QC LEADER</p>
                  </div>
                </div>

                <p className="mt-8 text-xl leading-9 text-green-100">
                  Bugün sadece bir dosya kapatmadın. Doğru kararlarla kaliteyi,
                  güvenliği ve üretimin sürdürülebilirliğini korudun.
                </p>

                <p className="mt-6 text-orange-300 text-xl font-black">
                  Quality is not inspected into a product. It is built into it.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mission15;