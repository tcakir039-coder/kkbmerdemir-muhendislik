import { useState } from "react";

const touchUpChecks = [
  {
    id: 1,
    icon: "🔍",
    title: "Hasarlı boya bölgeleri",
    desc: "Sevkiyat, montaj veya test sonrası oluşan çizik, darbe, yanık ve boya hasarları tespit edilir.",
  },
  {
    id: 2,
    icon: "🧹",
    title: "Yüzey hazırlığı",
    desc: "Touch-up öncesi hasarlı bölgede temizlik, zımpara ve uygun yüzey hazırlığı yapılır.",
  },
  {
    id: 3,
    icon: "🎨",
    title: "Uygun boya sistemi",
    desc: "Tamir boyasının mevcut boya sistemi ve teknik şartname ile uyumlu olduğu kontrol edilir.",
  },
  {
    id: 4,
    icon: "📏",
    title: "DFT ölçümü",
    desc: "Tamir sonrası kuru film kalınlığı şartname limitlerine göre doğrulanır.",
  },
  {
    id: 5,
    icon: "📸",
    title: "Fotoğraf ve kayıt",
    desc: "Touch-up öncesi ve sonrası fotoğraflar ile kalite kayıtları dosyalanır.",
  },
];

function Mission13({ playerName, onNext }) {
  const [selectedCards, setSelectedCards] = useState([]);
  const [feedback, setFeedback] = useState(null);

  function toggleCard(id) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  }

  function checkDecision() {
    const requiredIds = [1, 2, 3, 4, 5];

    const missingCards = touchUpChecks.filter(
      (card) => requiredIds.includes(card.id) && !selectedCards.includes(card.id)
    );

    if (missingCards.length === 0) {
      setFeedback({
        type: "success",
        title: "Touch-up kontrolü uygun",
        message:
          "Hasarlı boya bölgeleri tespit edildi, yüzey hazırlığı, uygun boya sistemi, DFT ölçümü ve kayıtlar tamamlandı. Touch-up işlemi kalite açısından kabul edilebilir.",
        missing: [],
      });
    } else {
      setFeedback({
        type: "warning",
        title: "Touch-up kontrolü eksik",
        message:
          "Touch-up kontrolü eksik yapılırsa lokal korozyon, kaplama uyumsuzluğu, düşük DFT ve final kabulde punch oluşması riski vardır.",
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
              16:15 • Touch-Up Kontrolü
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
                    SAHA BİLDİRİMİ
                  </p>
                  <h2 className="text-3xl font-black mt-3">
                    Boya hasarları görüldü, {playerName}
                  </h2>

                  <div className="mt-6 space-y-3 text-xl leading-9 text-slate-300">
                    <p>“Montaj ve test sonrası bazı boya hasarları tespit edildi.”</p>
                    <p>“Ekip touch-up işlemini tamamlamak istiyor.”</p>
                    <p>“Final kabul öncesi boya tamir uygunluğunu doğrulayınız.”</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
              <div className="h-64 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl">🖌️</div>
                  <p className="mt-4 text-slate-300 font-bold">
                    Touch-up fotoğraf alanı
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    Buraya gerçek touch-up öncesi / sonrası fotoğrafları eklenecek.
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Bölge</p>
                  <p className="font-bold text-lg">Support / Spool</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Hasar Tipi</p>
                  <p className="font-bold text-lg">Çizik / Darbe</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">DFT</p>
                  <p className="font-bold text-lg">Kontrol Bekliyor</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-slate-400">Durum</p>
                  <p className="font-bold text-lg text-orange-300">
                    Final öncesi kontrol
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-orange-500/10 border border-orange-400/40 p-6">
              <h3 className="text-2xl font-black text-orange-300">
                Kalite Notu
              </h3>
              <p className="mt-3 text-slate-200 leading-8">
                Touch-up küçük bir boya tamiri gibi görünse de, doğru yapılmadığında
                lokal korozyonun başlangıç noktası olabilir. Final kabul öncesi kayıtlı
                ve ölçümlü kontrol yapılmalıdır.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/20 p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black">Touch-Up Kontrol Masası</h2>
                <p className="mt-2 text-slate-400">
                  Final kabul öncesi boya tamirinde kontrol edeceğin maddeleri seç.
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
              {touchUpChecks.map((card) => {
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
              Touch-Up Uygunluğunu Değerlendir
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

export default Mission13;