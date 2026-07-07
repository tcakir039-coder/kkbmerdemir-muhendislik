import { useState } from "react";

const testPackageChecks = [
  {
    id: 1,
    icon: "📐",
    title: "Güncel izometri / test sınırı",
    desc: "Test paketinde güncel izometri, test limiti ve körleme noktaları doğrulanır.",
  },
  {
    id: 2,
    icon: "🗺️",
    title: "Weld Map & Weld Log",
    desc: "Test kapsamındaki tüm kaynakların weld map ve weld log kayıtları kontrol edilir.",
  },
  {
    id: 3,
    icon: "🔍",
    title: "NDT raporları",
    desc: "ITP’ye göre gerekli VT / MT / PT / UT / RT raporlarının tamamlandığı doğrulanır.",
  },
  {
    id: 4,
    icon: "📏",
    title: "Kalibrasyon belgeleri",
    desc: "Manometre ve test ekipmanlarının kalibrasyon geçerliliği kontrol edilir.",
  },
  {
    id: 5,
    icon: "✅",
    title: "Punch / NCR kapanışları",
    desc: "Test öncesi açık punch, NCR veya kritik eksik kayıt bulunmadığı doğrulanır.",
  },
];

function Mission14({ playerName, onNext }) {
  const [selectedCards, setSelectedCards] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function toggleCard(id) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  }

  function checkDecision() {
    const requiredIds = [1, 2, 3, 4, 5];

    const missingCards = testPackageChecks.filter(
      (card) => requiredIds.includes(card.id) && !selectedCards.includes(card.id)
    );

    if (missingCards.length === 0) {
      setFeedback({
        type: "success",
        title: "Test paketi kontrolü uygun",
        message:
          "Güncel izometri, weld map/log, NDT raporları, kalibrasyon belgeleri ve punch/NCR kapanışları kontrol edildi. Test paketi basınç testi ve final kabul için hazır değerlendirilebilir.",
        missing: [],
      });
    } else {
      setFeedback({
        type: "warning",
        title: "Test paketi kontrolü eksik",
        message:
          "Eksik test paketi ile basınç testi veya final kabul sürecine geçilirse izlenebilirlik kaybı, eksik NDT, açık punch/NCR ve kabul gecikmesi riski oluşur.",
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
              16:40 • Test Paketi Hazırlanması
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
                    DOSYA KONTROL ÇAĞRISI
                  </p>
                  <h2 className="text-3xl font-black mt-3">
                    Test paketi hazırlanıyor, {playerName}
                  </h2>

                  <div className="mt-6 space-y-3 text-xl leading-9 text-slate-300">
                    <p>“Hat basınç testi ve final kabul aşamasına yaklaşıyor.”</p>
                    <p>“Test paketi kalite kontrol onayınıza sunuldu.”</p>
                    <p>“Eksik kayıt, açık punch veya kapanmamış NCR olup olmadığını doğrulayınız.”</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
              <div className="h-64 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl">📦</div>
                  <p className="mt-4 text-slate-300 font-bold">
                    Test paketi dosya alanı
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    Buraya gerçek test paketi, izometri, weld log ve NDT raporu görselleri eklenecek.
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Test Paketi</p>
                  <p className="font-bold text-lg">TP-UTL-205</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Line No</p>
                  <p className="font-bold text-lg">UTL-STM-205</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Kaynak Sayısı</p>
                  <p className="font-bold text-lg">42</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Durum</p>
                  <p className="font-bold text-lg text-orange-300">
                    Dosya kontrolü
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-orange-500/10 border border-orange-400/40 p-6">
              <h3 className="text-2xl font-black text-orange-300">
                Kalite Notu
              </h3>
              <p className="mt-3 text-slate-200 leading-8">
                Test paketi, sahada yapılan kalite kontrollerinin resmi hafızasıdır.
                Eksik dokümanla yapılan test, teknik olarak tamamlanmış görünse bile
                kabul sürecinde geri dönebilir.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black">Test Paketi Kontrol Masası</h2>
                <p className="mt-2 text-slate-400">
                  Basınç testi ve final kabul öncesi doğrulayacağın kayıtları seç.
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
              {testPackageChecks.map((card) => {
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
              Test Paketi Uygunluğunu Değerlendir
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

export default Mission14;