import { useEffect, useRef } from "react";
import * as THREE from "three";
import { REDUCED } from "../lib/util";

/* Live WebGL scene behind each hero: a warp field of particles flying toward you,
   a turning wireframe knot with a glowing core, and orbiting "film rings".
   Colours follow the current palette (--red / --hi) as it cycles. */
export default function ThreeScene({ quiet = false }) {
  const wrap = useRef(null);

  useEffect(() => {
    const host = wrap.current, hero = host.closest(".hero");
    const small = innerWidth < 900;
    const calm = quiet || small;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.25 : 1.5));
    host.appendChild(renderer.domElement);

    const css = document.documentElement;
    const readColor = name => { const c = new THREE.Color(); try { c.setStyle(getComputedStyle(css).getPropertyValue(name).trim() || "#ff2b2b"); } catch { c.set("#ff2b2b"); } return c; };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, .1, 200);
    camera.position.set(0, 0, 14);

    /* warp particles */
    const COUNT = small ? 900 : 2200;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 3 + Math.random() * 22, a = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r * .6; pos[i * 3 + 2] = -Math.random() * 120;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const cvs = document.createElement("canvas"); cvs.width = cvs.height = 64;
    const g = cvs.getContext("2d"), grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(.3, "rgba(255,255,255,.6)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const dotTex = new THREE.CanvasTexture(cvs);
    const pMat = new THREE.PointsMaterial({ size: .22, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .9 });
    scene.add(new THREE.Points(pGeo, pMat));

    /* knot + core + rings */
    const center = new THREE.Vector3(small ? 0 : 4.5, small ? 2 : .5, -6);
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(4.2, 1.15, small ? 120 : 220, 18, 2, 3),
      new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: calm ? .08 : .16 }));
    knot.position.copy(center); scene.add(knot);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: calm ? .25 : .55 }));
    core.position.copy(center); scene.add(core);
    const rings = [0, 1, 2].map(i => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(6 + i * 1.6, .025, 8, 160), new THREE.MeshBasicMaterial({ transparent: true, opacity: .5 - i * .12 }));
      m.position.copy(center); m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0); scene.add(m); return m;
    });

    let acc = readColor("--red"), hi = readColor("--hi");
    pMat.color.copy(acc); knot.material.color.copy(acc); core.material.color.copy(hi);
    rings.forEach((r, i) => r.material.color.copy(i % 2 ? hi : acc));

    const resize = () => { const w = hero.clientWidth, h = hero.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(hero);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(hero);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; };
    addEventListener("pointermove", onMove);

    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      if (frame++ % 8 === 0) { acc = readColor("--red"); hi = readColor("--hi"); }
      pMat.color.lerp(acc, .08); knot.material.color.lerp(acc, .08); core.material.color.lerp(hi, .08);
      rings.forEach((r, i) => r.material.color.lerp(i % 2 ? hi : acc, .08));
      const arr = pGeo.attributes.position.array, speed = 9 + Math.min(scrollY / 40, 30);
      for (let i = 2; i < arr.length; i += 3) { arr[i] += dt * speed; if (arr[i] > 14) arr[i] -= 134; }
      pGeo.attributes.position.needsUpdate = true;
      knot.rotation.x = t * .12; knot.rotation.y = t * .18;
      core.rotation.x = -t * .4; core.rotation.y = t * .3; core.scale.setScalar(1 + Math.sin(t * 2) * .08);
      rings.forEach((r, i) => { r.rotation.x += dt * (.15 + i * .05); r.rotation.y += dt * (.1 - i * .04); });
      mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;
      camera.position.set(mouse.x * 4, -mouse.y * 2.5 - scrollY * .004, 14 + scrollY * .006);
      camera.lookAt(0, 0, -6);
      renderer.render(scene, camera);
    };
    host.classList.add("on");
    if (REDUCED) render(); else renderer.setAnimationLoop(() => { if (visible && !document.hidden) render(); });

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect(); io.disconnect(); removeEventListener("pointermove", onMove);
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
      dotTex.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [quiet]);

  return <div className="three-bg" ref={wrap} />;
}
