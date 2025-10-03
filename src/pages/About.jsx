// About.jsx
import React from "react";

export const About = () => {
  return (
    <section className="w-full bg-gray-100 py-12 px-6 flex justify-center">
      <div className="max-w-5xl w-full bg-white rounded-xl shadow-lg p-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Texto à esquerda */}
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-extrabold">
              <span className="block">SOBRE A</span>
              <span className="bg-cyan-400 px-2 py-1 rounded-md text-black">
                LUNYSSE:
              </span>
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Lunysse é uma plataforma que conecta você ao psicólogo ideal de
              forma rápida e segura. Nosso objetivo é facilitar o agendamento
              de sessões, oferecendo praticidade, confiança e bem-estar em cada
              encontro.
            </p>
          </div>

          {/* Imagem à direita */}
          <div className="flex justify-center">
             
          </div>
        </div>
      </div>
    </section>
  );
};
