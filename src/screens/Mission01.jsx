import { useState } from "react";
import mission01 from "../assets/mission01.jpg";

const controlCards = [
  {
    id: 1,
    icon: "🏭",
    title: "ISO 9001 Belgesi",
    desc: "İmalatçının kalite yönetim sistemi belgesi kontrol edilir.",
  },
  {
    id: 2,
    icon: "🔥",
    title: "ISO 3834 Kaynak Kalite Belgesi",
    desc: "Kaynaklı imalat yapacak firmanın kaynak kalite yeterliliği doğrulanır.",
  },
  {
    id: 3,
    icon: "👨‍🏭",
    title: "Kaynak Koordinasyon Personeli",
    desc: "IWE / IWT / IWS veya yetkin kaynak koordinasyon personeli kontrol edilir.",
  },
  {
    id: 4,
    icon: "🔍",
    title: "NDT Personel Sertifikaları",
    desc: "VT, MT, PT, UT, RT personellerinin geçerli sertifikaları kontrol edilir.",
  },
  {
    id: 5,
    icon: "📏",
    title: "Kalibrasyon Sistemi",
    desc: "Ölçüm cihazlarının kalibrasyon takip sistemi ve geçerlilikleri kontrol edilir.",
  },
];

function Mission01({ playerName, onNext }) {
  const [selectedCards, setSelectedCards] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function toggleCard(id) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  }

  function checkDecision() {
    const requiredIds = [1, 2, 3, 4, 5];

    const missingCards = controlCards.filter(
      (card) => requiredIds.includes(card.id) && !selectedCards.includes(card.id)
    );

    if (missingCards.length === 0) {
      setFeedback({
        type: "success",
        title: "İmalatçı ön yeterliliği uygun",
        message:
          "İmalatçının kalite yönetim sistemi, kaynak kalite yeterliliği, kaynak koordinasyonu, NDT personel sertifikaları ve kalibrasyon sistemi kontrol edildi. Bu aşama tamamlanmadan imalata başlanmamalıdır.",
        missing: [],
      });
    } else {
      setFeedback({
        type: "warning",
        title: "İmalatçı yeterlilik kontrolü eksik",
        message:
          "İmalatçı yeterlilik belgeleri tam doğrulanmadan imalata başlanması; kaynak kalitesi, izlenebilirlik, muayene güvenilirliği ve dokümantasyon açısından risk oluşturur.",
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
              08:30 • İmalatçı Sertifika Kontrolü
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
                    GÖREV ÇAĞRISI
                  </p>
                  <h2 className="text-3xl font-black mt-3">
                    Günaydın {playerName}
                  </h2>

                  <div className="mt-6 space-y-3 text-xl leading-9 text-slate-300">
                    <p>“Yeni imalat işi için firma dokümanları geldi.”</p>
                    <p>“İmalata başlamadan önce kalite yeterlilik kontrolü gerekiyor.”</p>
                    <p>
                      “İmalatçının belge, personel ve kontrol altyapısını doğrulayınız.”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
              <div className="overflow-hidden">
                <img
                  src={mission01}
                  alt="İmalatçı Sertifika Kontrolü"
                  className="h-80 w-full object-cover hover:scale-105 transition duration-700"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black">Görev</h3>
                <p className="mt-3 text-slate-300 leading-8">
                  İmalat başlamadan önce imalatçının kalite yeterlilik belgelerini
                  kontrol et. Eksik veya geçersiz belge, ilerleyen aşamalarda kalite
                  kontrol sürecini zayıflatır.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-orange-500/10 border border-orange-400/40 p-6">
              <h3 className="text-2xl font-black text-orange-300">
                Gerçek Hayattan
              </h3>
              <p className="mt-3 text-slate-200 leading-8">
                Kalite kontrol, sahada değil; imalatçı yeterlilik kontrolü ile başlar.
                Firma yetkinliği doğrulanmadan başlayan işlerde, sonradan uygunsuzluk
                kapatmak çok daha zor ve maliyetlidir.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black">
                  Sertifika Kontrol Masası
                </h2>
                <p className="mt-2 text-slate-400">
                  İmalat başlamadan önce kontrol edeceğin belgeleri seç.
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
              {controlCards.map((card) => {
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
              İmalatçı Yeterliliğini Değerlendir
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

export default Mission01;