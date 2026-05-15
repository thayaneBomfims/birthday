import { useEffect, useState } from "react";
import {
  Gift,
  Cake,
  Sparkles,
  PartyPopper,
  Heart,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!opened) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShowMessage(true);
    }, 1200);

    return () => window.clearTimeout(timeoutId);
  }, [opened]);

  return (
    <div className="min-h-screen overflow-hidden relative bg-gradient-to-b from-pink-200 via-pink-100 to-yellow-100">
      {/* BALÕES */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute text-5xl animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        >
          🎈
        </div>
      ))}

      {/* CONFETE */}
      {[...Array(40)].map((_, i) => (
        <div
          key={`conf-${i}`}
          className="absolute text-xl animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        >
          ✨
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="flex items-center gap-4 mb-8">
          <PartyPopper className="text-pink-700 w-10 h-10" />

          <h1 className="text-4xl md:text-7xl font-black text-pink-700 drop-shadow-lg">
            FELIZ ANIVERSÁRIO
          </h1>

          <PartyPopper className="text-pink-700 w-10 h-10" />
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-[40px] border-4 border-pink-300 shadow-2xl p-8 max-w-4xl">
          <img
            src="/karina.png"
            alt="Karina"
            className="w-64 h-64 object-cover rounded-full border-8 border-pink-400 shadow-xl mx-auto"
          />

          <h2 className="mt-6 text-5xl font-black text-gray-800">
            Karina 🎂
          </h2>

          <p className="mt-4 text-xl text-gray-700">
            Nossa squad leader nível lendário.
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-4 text-left">
            {[
              "Resolve caos em produção sem entrar em combustão 💻",
              "Transforma as reuniões que poderiam ser um e-mail, em um e-mail de fato ✨",
              "Tem paciência infinita com dúvidas repetidas 🙏",
              "Sobreviveu aos Freuds e a Black ☕",
              "Possui detecção automática de melhorias 🕵️",
              "Skill de liderança: absurdamente apelona 🚀",
            ].map((item) => (
              <div
                key={item}
                className="bg-pink-100 border border-pink-300 rounded-2xl p-4 shadow-lg text-gray-800 font-semibold"
              >
                {item}
              </div>
            ))}
          </div>

          {!opened ? (
            <button
              onClick={() => setOpened(true)}
              className="mt-10 bg-pink-600 hover:bg-pink-700 transition-all text-white px-8 py-4 rounded-2xl shadow-xl text-2xl font-bold flex items-center gap-3 mx-auto animate-pulse"
            >
              <Gift />
              Abrir Presente
            </button>
          ) : (
            <div className="mt-10 animate-[fade_1s_ease]">
              <div className="flex justify-center">
                <div className="bg-pink-200 border-4 border-pink-400 rounded-full p-8 shadow-2xl">
                  <Cake className="w-24 h-24 text-pink-700" />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-3 text-pink-700 text-3xl font-black">
                <Sparkles />
                PRESENTE DESBLOQUEADO
                <Sparkles />
              </div>

              <div className="mt-8 bg-white rounded-[32px] border-4 border-yellow-300 p-8 shadow-xl">
                <p className="text-3xl font-black text-pink-700">
                  🏆 Troféu
                </p>

                <p className="mt-4 text-2xl text-gray-800 font-bold">
                  “Líder mais paciente da galáxia”
                </p>

                <div className="flex justify-center gap-2 mt-4 text-yellow-500">
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                </div>

                {showMessage && (
                  <div className="mt-8 animate-[fade_2s_ease]">
                    <p className="text-lg text-gray-700">
                      Brincadeiras à parte...
                    </p>

                    <p className="mt-5 text-xl text-gray-800 leading-9">
                      Obrigado por ser uma liderança firme sem deixar de ser gentil,
                      por ajudar o time nos momentos difíceis e por conseguir manter
                      a calma mesmo quando o caos resolve atacar.
                    </p>

                    <p className="mt-5 text-xl text-gray-800 leading-9">
                      Que seu novo ciclo venha cheio de felicidade, sucesso,
                      reconhecimento e, se o universo colaborar, menos bugs em
                      produção.
                    </p>

                    <div className="mt-6 flex justify-center">
                      <Heart className="text-pink-600 w-10 h-10 animate-pulse" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {opened && (
        <div className="fixed right-0 bottom-2 z-50 flex flex-col items-end">
          <div className="relative animate-bounce">
            <video
              autoPlay
              loop
              playsInline
              muted={muted}
              className="w-40 md:w-52 rounded-3xl border-4 border-pink-400 shadow-2xl"
            >
              <source src="/foca.mp4" type="video/mp4" />
            </video>

            {/* BOTÃO MUTE */}
            <button
              onClick={() => setMuted(!muted)}
              className="absolute top-2 right-2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition"
            >
              {muted ? (
                <VolumeX className="w-5 h-5 text-pink-700" />
              ) : (
                <Volume2 className="w-5 h-5 text-pink-700" />
              )}
            </button>
          </div>

          <div className="bg-white border-2 border-pink-300 rounded-2xl mt-2 px-3 py-2 shadow-lg">
            <p className="text-center font-black text-pink-700 text-sm">
              FOCA DA MEIA-NOITE
            </p>

            <p className="text-center text-xs text-gray-600">
              oficialmente em modo aniversário 🦭
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
