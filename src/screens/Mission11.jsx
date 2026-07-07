import { useState } from "react";

const ndtChecks = [
  {
    id: 1,
    icon: "📋",
    title: "ITP / NDT kapsamı",
    desc: "Hangi kaynaklara hangi NDT yönteminin uygulanacağı ITP ve şartnameye göre kontrol edilir.",
  },
  {
    id: 2,
    icon: "👷",
    title: "NDT personel sertifikası",
    desc: "NDT uygulayan personelin yöntem ve seviye bazında yetkinliği doğrulanır.",
  },
  {
    id: 3,
    icon: "📏",
    title: "Cihaz kalibrasyonu",
    desc: "UT, MT, PT veya RT ekipmanlarının kalibrasyon ve doğrulama durumu kontrol edilir.",
  },
  {
    id: 4,
    icon: "🔍",
    title: "Yöntem uygunluğu",
    desc: "VT sonrası PT, MT, UT veya RT yönteminin malzeme ve kaynak tipine uygunluğu değerlendirilir.",
  },
  {
    id: 5,
    icon: "📄",
    title: "NDT raporu",
    desc: "Muayene sonucu, kaynak no, operatör, cihaz ve kabul kriterleriyle birlikte kayıt altına alınır.",
  },
];

function Mission11({ playerName, onNext }) {
  const [selectedCards, setSelectedCards] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function toggleCard(id) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  }

  function checkDecision() {
    const requiredIds = [1, 2, 3, 4, 5];

    const missingCards = ndtChecks.filter(
      (card) => requiredIds.includes(card.id) && !selectedCards.includes(card.id)
    );

    if (missingCards.length === 0) {
      setFeedback({
        type: "success",
        title: "NDT kontrol süreci uygun",
        message:
          "ITP/NDT kapsamı, personel yeterliliği, cihaz kalibrasyonu, yöntem uygunluğu ve NDT raporu kontrol edildi. Kaynak kabul süreci güvenilir kayıtlarla ilerleyebilir.",
        missing: [],
      });
    } else {
      setFeedback({
        type: "warning",
        title: "NDT kontrolü eksik",
        message:
          "NDT kapsamı, personel yeterliliği veya cihaz kalibrasyonu doğrulanmadan yapılan muayene güvenilir kabul edilemez. Bu durum kaynak kabulünde hatalı karar ve izlenebilirlik problemi oluşturabilir.",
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
              15:00 • MT / PT / UT / RT Kontrolü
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
                    NDT ÇAĞRISI
                  </p>
                  <h2 className="text-3xl font-black mt-3">
                    VT tamamlandı, {playerName}
                  </h2>

                  <div className="mt-6 space-y-3 text-xl leading-9 text-slate-300">
                    <p>“Kaynakların görsel muayenesi tamamlandı.”</p>
                    <p>“ITP’ye göre ilave NDT uygulaması gerekiyor.”</p>
                    <p>“NDT başlamadan önce kapsam, personel ve cihaz uygunluğunu doğrulayınız.”</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
              <div className="h-64 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl">🔬</div>
                  <p className="mt-4 text-slate-300 font-bold">
                    NDT cihazı / rapor alanı
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    Buraya gerçek UT cihazı, MT/PT uygulaması veya NDT raporu görseli eklenecek.
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Kaynak No</p>
                  <p className="font-bold text-lg">W-205</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Yöntem</p>
                  <p className="font-bold text-lg">MT / PT / UT / RT</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Kapsam</p>
                  <p className="font-bold text-lg">ITP’ye göre</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Durum</p>
                  <p className="font-bold text-lg text-orange-300">
                    NDT öncesi kontrol
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-orange-500/10 border border-orange-400/40 p-6">
              <h3 className="text-2xl font-black text-orange-300">
                Kalite Notu
              </h3>
              <p className="mt-3 text-slate-200 leading-8">
                NDT yalnızca “test yapıldı” demek değildir. Doğru kaynakta, doğru yöntemle,
                yetkin personel ve uygun cihazla yapılmalı; sonuçlar izlenebilir raporlarla desteklenmelidir.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black">NDT Kontrol Masası</h2>
                <p className="mt-2 text-slate-400">
                  NDT uygulaması öncesi doğrulayacağın kontrol adımlarını seç.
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
              {ndtChecks.map((card) => {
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
              NDT Uygunluğunu Değerlendir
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

export default Mission11;