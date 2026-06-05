"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [started, setStarted] = useState(false);

  const startExperience = () => {
    setStarted(true);
    audioRef.current?.play().catch(() => {});
  };

  const moments = [
    {
      day: "Día 1",
      title: "Esa noche",
      text: "Hablamos por WhatsApp durante horas. Y cuando desperté al día siguiente, lo primero que pensé fue en seguir hablando contigo.",
    },
    {
      day: "Día 10",
      title: "Siempre en mi mente",
      text: "Me di cuenta de que no podía dejar de pensar en ti. Quería contarte todo, escucharte hablar de cualquier cosa y compartir cada momento contigo.",
    },
    {
      day: "Día 40",
      title: "Lo mejor de mis días",
      text: "Entendí que tienes una forma especial de mejorar cualquier día. Tu presencia trae calma, alegría y una felicidad que no sabía que necesitaba.",
    },
    {
      day: "Día 60",
      title: "La mujer con la que quiero construir una vida",
      text: "Fue aquí donde entendí que no solo quería estar contigo. Quería construir una familia contigo, cuidarte, protegerte y caminar juntos por todo lo que venga.",
    },
    {
      day: "Día 80",
      title: "Un futuro contigo",
      text: "Empecé a mirar anillos de promesa. No porque sintiera prisa, sino porque cuando pienso en mi futuro, siempre apareces tú.",
    },
    {
      day: "Día 100",
      title: "El comienzo",
      text: "Cien días después, siento que esto apenas empieza. Y con Dios primero, espero que esta historia esté llena de amor, crecimiento, aventuras y muchísimos años juntos.",
    },
  ];

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {!started && (
        <section className="h-screen flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-7xl md:text-9xl font-black mb-8">
            Ashley ❤️
          </h1>

          <p className="text-xl text-zinc-400 max-w-xl mb-12">
            Tengo algo especial para mostrarte.
          </p>

          <button
            onClick={startExperience}
            className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition"
          >
            Comenzar nuestra historia
          </button>
        </section>
      )}

      {started && (
        <>
          {/* HERO */}
          <section className="h-screen flex flex-col items-center justify-center text-center px-6 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

            <div className="relative z-10">
              <h1 className="text-6xl md:text-8xl font-black mb-6">
                Ashley
              </h1>

              <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl">
                100 días contigo.
                <br />
                Y siento que apenas comienza nuestra historia.
              </p>

              <div className="mt-12 text-4xl animate-bounce">
                ↓
              </div>
            </div>
          </section>

          {/* FOTO PRINCIPAL */}
          <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
              <Image
                src="/photo1.jpg"
                alt="Nosotros"
                width={1200}
                height={800}
                className="rounded-3xl w-full shadow-2xl"
              />
            </div>
          </section>

          {/* TIMELINE */}
          <section className="max-w-6xl mx-auto px-6 py-20">
            {moments.map((moment, index) => (
              <div
                key={index}
                className={`mb-40 flex ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }`}
              >
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-xl shadow-2xl">
                  <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-4">
                    {moment.day}
                  </p>

                  <h2 className="text-3xl font-bold mb-4">
                    {moment.title}
                  </h2>

                  <p className="text-zinc-300 leading-8">
                    {moment.text}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* GALERÍA */}
          <section className="py-24 px-6">
            <h2 className="text-5xl font-bold text-center mb-16">
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Image
                src="/photo1.jpg"
                alt=""
                width={500}
                height={700}
                className="rounded-3xl"
              />

              <Image
                src="/photo2.jpg"
                alt=""
                width={500}
                height={700}
                className="rounded-3xl"
              />

              <Image
                src="/photo3.jpg"
                alt=""
                width={500}
                height={700}
                className="rounded-3xl"
              />
              
              <Image
                src="/photo4.jpg"
                alt=""
                width={500}
                height={700}
                className="rounded-3xl"
              />

              <Image
                src="/photo5.jpg"
                alt=""
                width={500}
                height={700}
                className="rounded-3xl"
              />

              <Image
                src="/photo6.jpg"
                alt=""
                width={500}
                height={700}
                className="rounded-3xl"
              />

            </div>
          </section>

          {/* FINAL */}
          <section className="min-h-screen flex items-center justify-center px-6">
            <div className="text-center max-w-4xl">
              <h2 className="text-5xl md:text-7xl font-black mb-10">
                Para Ashley, el amor de mi vida
              </h2>

              <p className="text-2xl text-zinc-300 leading-relaxed">
                Gracias por estos primeros 100 días.
                <br />
                Gracias por cada conversación,
                cada sonrisa,
                cada momento
                y gracias por amarme.
                <br />
                <br />
                Si Dios lo permite,
                este será solamente el comienzo
                de una historia hermosa, te amo tanto ♥
              </p>

              <div className="mt-16 text-6xl">
                ❤️
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}