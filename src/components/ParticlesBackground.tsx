import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

/**
 * Fundo de partículas (teia) usando tsparticles — a versão mantida do particles.js.
 * Para mudar as cores do efeito, edite `color` e `links.color` abaixo.
 */
export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fpsLimit: 60,
      particles: {
        number: { value: 90, density: { enable: true } },
        color: { value: "#aab4d1" },
        shape: { type: "circle" },
        opacity: { value: 0.55 },
        size: { value: 2.5 },
        links: {
          enable: true,
          distance: 150,
          color: "#8793b5",
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2.2,
          direction: "none",
          outModes: { default: "out" },
        },
      },
      interactivity: {
        // escuta o mouse na janela toda (funciona mesmo com conteúdo por cima)
        detectsOn: "window",
        events: {
          onHover: { enable: true, mode: "grab" },
          onClick: { enable: true, mode: "push" },
          resize: { enable: true },
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.8 } },
          push: { quantity: 4 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  if (!init) return null;

  return <Particles id="tsparticles" className="particles-bg" options={options} />;
}
