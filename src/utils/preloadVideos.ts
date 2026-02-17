export type PreloadItem = {
  src: string;
  weight?: number; // por si un video pesa más, le damos más peso al progreso
};

export async function preloadVideos(
  items: PreloadItem[],
  onProgress: (p01: number) => void
) {
  const totalWeight = items.reduce((a, b) => a + (b.weight ?? 1), 0);
  let doneWeight = 0;

  // Progreso interno por item (0..1), lo promediamos ponderado
  const itemProgress = new Map<string, number>();

  function emit() {
    let acc = 0;
    for (const it of items) {
      const w = it.weight ?? 1;
      const p = itemProgress.get(it.src) ?? 0;
      acc += w * p;
    }
    onProgress(Math.max(0, Math.min(1, acc / totalWeight)));
  }

  const promises = items.map(
    (it) =>
      new Promise<void>((resolve) => {
        const v = document.createElement("video");
        v.preload = "metadata";
        v.muted = true;
        v.playsInline = true;

        // En cuanto tenga metadata, ya sabemos duration y es “usable”
        v.addEventListener("loadedmetadata", () => {
          itemProgress.set(it.src, 0.7);
          emit();
        });

        // Cuando puede reproducir (buffer mínimo), mejor
        v.addEventListener("canplay", () => {
          itemProgress.set(it.src, 1.0);
          emit();
          doneWeight += it.weight ?? 1;
          resolve();
        });

        v.addEventListener("error", () => {
          // no bloqueamos demo por un error; marcamos como completo
          itemProgress.set(it.src, 1.0);
          emit();
          doneWeight += it.weight ?? 1;
          resolve();
        });

        // Cache warm-up: fuerza request del recurso
        v.src = it.src;
        v.load();

        // progreso inicial
        itemProgress.set(it.src, 0.05);
        emit();
      })
  );

  await Promise.all(promises);
  onProgress(1);
}
