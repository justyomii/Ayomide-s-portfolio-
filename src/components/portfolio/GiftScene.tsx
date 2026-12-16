"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Stage = "sealed" | "opening" | "card" | "unfolding" | "reading";
const smooth = (v: number) => {
  const x = THREE.MathUtils.clamp(v, 0, 1);
  return x * x * (3 - 2 * x);
};

// All objects, lighting and movement are rendered in a real WebGL scene.
export default function GiftScene({
  stage,
  reduced,
  onReady,
}: {
  stage: Stage;
  reduced: boolean;
  onReady: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(stage);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setUnavailable(true);
      onReady();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.5;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xffedcf, 0x382032, 0.7));
    const key = new THREE.DirectionalLight(0xffe5bd, 2.5);
    key.position.set(-3, 7, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, {
      left: -6,
      right: 6,
      top: 7,
      bottom: -5,
    });
    key.shadow.radius = 4;
    key.shadow.normalBias = 0.025;
    key.shadow.bias = -0.0002;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffc9b7, 1.5);
    rim.position.set(4, 4, -4);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xe6d5ff, 0.4);
    fill.position.set(5, 1, 5);
    scene.add(fill);

    const textures: THREE.Texture[] = [];
    function paperTexture(cover: boolean) {
      const canvas = document.createElement("canvas");
      canvas.width = 768;
      canvas.height = 1024;
      const c = canvas.getContext("2d")!;
      c.fillStyle = "#f7edda";
      c.fillRect(0, 0, 768, 1024);
      for (let i = 0; i < 18000; i++) {
        const shade = i % 2 ? "#bbaa8720" : "#ffffff45";
        c.fillStyle = shade;
        c.fillRect((i * 173.31) % 768, (i * 317.77) % 1024, 1, 1);
      }
      c.strokeStyle = "#b18a4e";
      c.lineWidth = 2;
      c.strokeRect(39, 39, 690, 946);
      c.strokeStyle = "#d4b98b";
      c.lineWidth = 1;
      c.strokeRect(48, 48, 672, 928);
      c.textAlign = "center";
      if (cover) {
        c.fillStyle = "#8d6839";
        c.font = "24px Georgia";
        c.fillText("S I X T E E N  D E C E M B E R", 384, 150);
        c.fillStyle = "#673447";
        c.font = "italic 78px Georgia";
        c.fillText("To my", 384, 355);
        c.fillText("favourite", 384, 455);
        c.fillText("person.", 384, 555);
        c.font = "27px Georgia";
        c.fillStyle = "#96774f";
        c.fillText("A few words, just for you.", 384, 670);
        c.font = "italic 32px Georgia";
        c.fillText("With all my love", 384, 864);
      } else {
        c.textAlign = "left";
        c.fillStyle = "#784656";
        c.font = "italic 56px Georgia";
        c.fillText("My love,", 92, 172);
        c.fillStyle = "#7e7060";
        c.font = "23px Georgia";
        [
          "Of all the things I could give you,",
          "I wanted this one to remind you",
          "how much you mean to me.",
          "",
          "Every little detail, every word,",
          "made with you in mind.",
          "",
          "Happy anniversary, Ayomide.",
          "I am so glad it is you.",
        ].forEach((line, i) => c.fillText(line, 92, 270 + i * 47));
        c.fillStyle = "#784656";
        c.font = "italic 37px Georgia";
        c.fillText("Always yours,", 92, 840);
        c.fillText("Akachukwu", 92, 890);
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      textures.push(texture);
      return texture;
    }
    const wine = new THREE.MeshPhysicalMaterial({
      color: 0x3b0c22,
      roughness: 0.4,
      metalness: 0.12,
      clearcoat: 0.12,
      sheen: 0.05,
      sheenColor: new THREE.Color(0xa97681),
      sheenRoughness: 0.55,
    });
    const inner = new THREE.MeshStandardMaterial({
      color: 0x341b29,
      roughness: 0.9,
    });
    const gold = new THREE.MeshPhysicalMaterial({
      color: 0xd6b783,
      roughness: 0.28,
      metalness: 0.58,
      side: THREE.DoubleSide,
    });
    const paper = new THREE.MeshStandardMaterial({
      color: 0xf5e6c7,
      roughness: 0.92,
    });
    const coverMaterial = new THREE.MeshBasicMaterial({
      map: paperTexture(true),
    });
    const insideMaterial = new THREE.MeshBasicMaterial({
      map: paperTexture(false),
    });
    function block(
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      material: THREE.Material,
      x = 0,
      y = 0,
      z = 0,
      radius = 0.06,
    ) {
      const mesh = new THREE.Mesh(
        new RoundedBoxGeometry(
          w,
          h,
          d,
          3,
          Math.min(radius, w / 3, h / 3, d / 3),
        ),
        material,
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }
    const box = new THREE.Group();
    scene.add(box);
    block(box, 3, 0.16, 2.45, wine, 0, 0.08, 0);
    block(box, 3, 1.55, 0.12, wine, 0, 0.85, 1.165);
    block(box, 3, 1.55, 0.12, wine, 0, 0.85, -1.165);
    block(box, 0.12, 1.55, 2.25, wine, -1.44, 0.85, 0);
    block(box, 0.12, 1.55, 2.25, wine, 1.44, 0.85, 0);
    block(box, 2.73, 0.035, 2.18, inner, 0, 0.18, 0);
    // Satin ribbon follows the edges of the box, rather than a painted stripe.
    block(box, 0.34, 1.58, 0.018, gold, 0, 0.85, 1.232, 0.006);
    block(box, 0.34, 1.58, 0.018, gold, 0, 0.85, -1.232, 0.006);
    block(box, 0.018, 1.58, 0.34, gold, 1.509, 0.85, 0, 0.006);
    block(box, 0.018, 1.58, 0.34, gold, -1.509, 0.85, 0, 0.006);
    const lid = new THREE.Group();
    lid.position.y = 1.72;
    box.add(lid);
    block(lid, 3.17, 0.22, 2.61, wine);
    block(lid, 0.35, 0.018, 2.63, gold, 0, 0.12, 0, 0.005);
    block(lid, 3.19, 0.02, 0.35, gold, 0, 0.123, 0, 0.005);
    block(lid, 0.35, 0.23, 0.016, gold, 0, 0, 1.312, 0.005);
    block(lid, 0.35, 0.23, 0.016, gold, 0, 0, -1.312, 0.005);
    block(lid, 0.016, 0.23, 0.35, gold, 1.592, 0, 0, 0.005);
    block(lid, 0.016, 0.23, 0.35, gold, -1.592, 0, 0, 0.005);
    function ribbon(points: number[][], width: number) {
      const curve = new THREE.CatmullRomCurve3(
        points.map(
          (p) => new THREE.Vector3(...(p as [number, number, number])),
        ),
      );
      const vertices: number[] = [];
      const indices: number[] = [];
      for (let i = 0; i <= 64; i++) {
        const p = curve.getPoint(i / 64);
        const twist = Math.sin((i / 64) * Math.PI) * 0.3;
        vertices.push(
          p.x - (twist * width) / 2,
          p.y,
          p.z - width / 2,
          p.x + (twist * width) / 2,
          p.y,
          p.z + width / 2,
        );
        if (i < 64) {
          const n = i * 2;
          indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, gold);
      m.castShadow = true;
      m.receiveShadow = true;
      lid.add(m);
    }
    ribbon(
      [
        [0, 0.24, 0],
        [-0.5, 0.72, -0.06],
        [-1, 0.58, -0.12],
        [-0.8, 0.22, 0.04],
        [0, 0.22, 0.04],
      ],
      0.3,
    );
    ribbon(
      [
        [0, 0.25, 0.04],
        [0.5, 0.78, 0.1],
        [1, 0.6, 0.08],
        [0.8, 0.25, -0.06],
        [0, 0.24, 0],
      ],
      0.3,
    );
    ribbon(
      [
        [0, 0.23, 0],
        [-0.45, 0.22, 0.22],
        [-0.9, 0.19, 0.48],
        [-1.3, 0.14, 0.65],
        [-1.48, -0.38, 0.75],
      ],
      0.32,
    );
    ribbon(
      [
        [0, 0.23, 0],
        [0.3, 0.19, -0.3],
        [0.6, 0.16, -0.9],
        [0.7, -0.15, -1.31],
        [0.75, -0.55, -1.34],
      ],
      0.29,
    );
    const knot = block(lid, 0.36, 0.23, 0.4, gold, 0, 0.29, 0, 0.09);
    knot.rotation.z = -0.18;

    const book = new THREE.Group();
    scene.add(book);
    book.visible = false;
    // The book pivots at its spine, with separate paper faces and a thick cover.
    block(book, 2.25, 3.05, 0.055, paper, 0, 0, 0, 0.018);
    const innerFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 3.02),
      insideMaterial,
    );
    innerFace.position.z = 0.03;
    book.add(innerFace);
    const hinge = new THREE.Group();
    hinge.position.set(-1.125, 0, 0.065);
    book.add(hinge);
    block(hinge, 2.25, 3.05, 0.045, paper, 1.125, 0, 0, 0.018);
    const coverFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 3.02),
      coverMaterial,
    );
    coverFace.position.set(1.125, 0, 0.024);
    hinge.add(coverFace);
    const reverseFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 3.02),
      insideMaterial,
    );
    reverseFace.position.set(1.125, 0, -0.024);
    reverseFace.rotation.y = Math.PI;
    hinge.add(reverseFace);
    const wax = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.17, 0.035, 40),
      new THREE.MeshPhysicalMaterial({
        color: 0x6d293d,
        roughness: 0.45,
        clearcoat: 0.3,
      }),
    );
    wax.rotation.x = Math.PI / 2;
    wax.position.set(1.125, -0.81, 0.055);
    hinge.add(wax);
    const sealRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.12, 0.009, 8, 40),
      gold,
    );
    sealRing.position.set(1.125, -0.81, 0.078);
    hinge.add(sealRing);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.ShadowMaterial({ color: 0x08040a, opacity: 0.28 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    scene.add(ground);
    const confetti = Array.from({ length: 55 }, (_, i) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.045 + (i % 3) * 0.015, 0.11),
        new THREE.MeshStandardMaterial({
          color: [0xe5c690, 0xb57581, 0xf0dfba][i % 3],
          metalness: 0.5,
          roughness: 0.35,
          side: THREE.DoubleSide,
        }),
      );
      mesh.visible = false;
      scene.add(mesh);
      return mesh;
    });
    const initialCamera = new THREE.Vector3(4.8, 4.1, 7.8),
      readingCamera = new THREE.Vector3(0.6, 3.25, 8.2);
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    let frame = 0,
      openingAt: number | null = null,
      unfoldingAt: number | null = null;
    const start = performance.now();
    let firstFrame = true;
    function render(now: number) {
      const current = stageRef.current;
      if (current !== "sealed" && openingAt === null) openingAt = now;
      if (current === "unfolding" && unfoldingAt === null) unfoldingAt = now;
      const elapsed = openingAt === null ? 0 : (now - openingAt) / 1000;
      const lift = smooth((elapsed - 0.2) / 1.8),
        rise = smooth((elapsed - 1.8) / 1.7),
        cameraShift = smooth((elapsed - 1.5) / 2);
      box.rotation.y = reduced
        ? -0.15
        : -0.15 + Math.sin((now - start) / 2800) * 0.035 * (1 - rise);
      box.position.set(0.65 * rise, -0.2 * rise, -1.3 * rise);
      box.scale.setScalar(1 - 0.28 * rise);
      lid.position.set(0.8 * lift, 1.72 + 1.55 * lift, -0.5 * lift);
      lid.rotation.set(-0.35 * lift, 0, -0.32 * lift);
      book.visible = rise > 0;
      book.scale.setScalar(0.2 + 0.85 * rise);
      book.position.set(-0.12 * rise, 0.8 + 1.75 * rise, 0.1 + 0.9 * rise);
      book.rotation.set(-0.13 + 0.2 * rise, 0.1 - 0.28 * rise, -0.035 * rise);
      const unfold =
        unfoldingAt === null ? 0 : smooth((now - unfoldingAt) / 1800);
      hinge.rotation.y = -Math.PI * 0.88 * unfold;
      book.position.x += 0.8 * unfold;
      camera.position.lerpVectors(initialCamera, readingCamera, cameraShift);
      camera.position.z += 0.6 * unfold;
      camera.lookAt(0, 1.2 + 1.05 * cameraShift, 0);
      confetti.forEach((mesh, i) => {
        const t = elapsed - 0.65 - (i % 7) * 0.035;
        mesh.visible = t > 0 && t < 2.4 && !reduced;
        if (!mesh.visible) return;
        const angle = i * 2.399;
        const speed = 1.25 + (i % 5) * 0.3;
        mesh.position.set(
          Math.cos(angle) * speed * t,
          1.8 + 3 * t - 2.5 * t * t,
          Math.sin(angle) * speed * t,
        );
        mesh.rotation.set(i + t * 3, t * ((i % 3) + 1), t * 2 + i);
      });
      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        onReady();
      }
      frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((m) => m.dispose());
        }
      });
      textures.forEach((texture) => texture.dispose());
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, onReady]);
  return (
    <div ref={hostRef} className="gift-webgl" aria-hidden="true">
      {unavailable && (
        <p className="gift-scene-fallback">A letter, made with love.</p>
      )}
    </div>
  );
}
