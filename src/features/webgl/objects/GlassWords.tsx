import { useCallback, useRef } from "react";
import { Center, Text3D } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GlassWordsProps {
  text: string;
  font: string;
  reduceMotion: boolean;
  /** Persentase posisi tepi kiri dan tepi bawah teks 3D di dalam stage. */
  onLayout?: (left: number, bottom: number) => void;
}

/**
 * Teks 3D "inflate" (gelembung/balon) untuk hero section.
 *
 * Material sengaja `meshBasicMaterial` putih polos: tidak terpengaruh cahaya
 * atau environment sama sekali, sehingga huruf tampil putih rata tanpa efek
 * pencahayaan. Geometri tetap menggelembung (bevel tebal + halus) agar bentuk
 * balonnya tetap terlihat dari siluetnya.
 */
export function GlassWords({
  text,
  font,
  reduceMotion,
  onLayout,
}: GlassWordsProps) {
  const group = useRef<THREE.Group>(null!);
  const textWidth = useRef(10);
  const textHeight = useRef(1);
  const lastLayout = useRef({ left: -1, bottom: -1, time: -1 });

  // Dimensi teks (satuan lokal) diukur oleh <Center>; dipakai untuk skala
  // responsif dan untuk menyelaraskan label DOM di bawah teks 3D.
  const onCentered = useCallback(
    ({ width, height }: { width: number; height: number }) => {
      textWidth.current = width;
      textHeight.current = height;
    },
    [],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const fit = Math.min(1.3, (state.viewport.width * 0.8) / textWidth.current);

    // Teks 3D tetap diam. Hanya skala responsif yang dipertahankan agar teks
    // tidak terclip di tepi kanan/kiri saat layar berubah ukuran.
    if (reduceMotion) {
      g.scale.setScalar(fit);
    } else {
      g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, fit, 5, delta));
    }

    if (!onLayout) return;

    // Posisi final (bukan skala transien) supaya label DOM tidak ikut
    // bergerak selama animasi tumbuh.
    const left =
      50 - ((textWidth.current * fit) / 2 / state.viewport.width) * 100;
    const bottom =
      50 - ((textHeight.current * fit) / 2 / state.viewport.height) * 100;

    const previous = lastLayout.current;
    const changed =
      Math.abs(left - previous.left) > 0.25 ||
      Math.abs(bottom - previous.bottom) > 0.25;

    // Tulis ke DOM maksimal ~10x/detik, bukan setiap frame.
    if (changed && state.clock.elapsedTime - previous.time >= 0.1) {
      lastLayout.current = { left, bottom, time: state.clock.elapsedTime };
      onLayout(left, bottom);
    }
  });

  return (
    <group ref={group} scale={0.01}>
      <Center onCentered={onCentered}>
        <Text3D
          font={font}
          size={2.0} // lebih kecil agar bevel besar tidak melampaui layar
          height={0.25} // ekstrusi dangkal, seperti balon
          curveSegments={100} // kurva huruf sangat halus (bukan segi-segi)
          // bevelEnabled
          // bevelThickness={0.15} // tepi melengkung keluar lebih jauh → efek membeku/gelembung
          // bevelSize={0.10} // mendekati thickness, membuat sudut sangat bulat seperti balon
          // bevelSegments={10} // lebih banyak segmen → lengkungan benar-benar halus, tidak mengotak
          letterSpacing={0.02} // jarak lebih lebar antar huruf supaya gelembung tidak menyatu
          lineHeight={1}
        >
          {text}
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </Text3D>
      </Center>
    </group>
  );
}
