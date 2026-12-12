import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
import type { DestinationPreset, MascotId, TripPlan } from '../../types/travel';
import { MASCOTS } from '../../data/mascots';

interface ProjectedPin {
  preset: DestinationPreset;
  x: number;
  y: number;
  visible: boolean;
  scale: number;
}

interface InteractiveGlobeProps {
  presets: DestinationPreset[];
  selectedPreset: DestinationPreset | null;
  focusTarget: { lat: number; lng: number } | null;
  globeMode: 'intro' | 'search' | 'exploring';
  exploringTrip: TripPlan | null;
  activeMascot: MascotId;
  savedCities: string[];
  onSelectPreset: (preset: DestinationPreset) => void;
  onHoverPreset: (preset: DestinationPreset | null) => void;
}

const GLOBE_RADIUS = 1.6;

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((lng + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function buildEarthTexture(): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Deep starry-cosmos ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#0D234A');
  oceanGrad.addColorStop(0.5, '#133163');
  oceanGrad.addColorStop(1, '#0B1B3B');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle graticule lines
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.08)';
  ctx.lineWidth = 1;
  for (let lng = -150; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Draw real world countries from world-atlas
  const topology = countriesAtlas as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  const geo = feature(topology, topology.objects.countries);

  const drawRing = (ring: number[][]) => {
    if (ring.length < 2) return;
    for (let i = 0; i < ring.length; i++) {
      const [lng, lat] = ring[i];
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        const [prevLng] = ring[i - 1];
        if (Math.abs(lng - prevLng) > 180) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
    }
    ctx.closePath();
  };

  ctx.fillStyle = '#235E7A';
  ctx.strokeStyle = 'rgba(125, 226, 209, 0.48)';
  ctx.lineWidth = 1.4;

  for (const feat of geo.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    ctx.beginPath();
    if (geom.type === 'Polygon') {
      for (const ring of geom.coordinates) {
        drawRing(ring);
      }
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        for (const ring of poly) {
          drawRing(ring);
        }
      }
    }
    ctx.fill();
    ctx.stroke();
  }

  // Soft dot stipple texture inside land/globe for tactile editorial feel
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  for (let x = 0; x < width; x += 24) {
    for (let y = 0; y < height; y += 24) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function InteractiveGlobe({
  presets,
  selectedPreset,
  focusTarget,
  globeMode,
  exploringTrip,
  activeMascot,
  savedCities,
  onSelectPreset,
  onHoverPreset,
}: InteractiveGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pins, setPins] = useState<ProjectedPin[]>([]);
  const [exploringPin, setExploringPin] = useState<{ x: number; y: number; visible: boolean } | null>(
    null,
  );

  const focusTargetRef = useRef(focusTarget);
  const globeModeRef = useRef(globeMode);
  const exploringTripRef = useRef(exploringTrip);
  const presetsRef = useRef(presets);

  useEffect(() => {
    focusTargetRef.current = focusTarget;
  }, [focusTarget]);

  useEffect(() => {
    globeModeRef.current = globeMode;
  }, [globeMode]);

  useEffect(() => {
    exploringTripRef.current = exploringTrip;
  }, [exploringTrip]);

  useEffect(() => {
    presetsRef.current = presets;
  }, [presets]);

  const initialDistance = typeof window !== 'undefined' && window.innerWidth < 768 ? 5.3 : 4.55;
  const camStateRef = useRef({
    lat: 24,
    lng: 22,
    distance: initialDistance,
    targetLat: 24,
    targetLng: 22,
    targetDistance: initialDistance,
    viewShiftY: 0,
    targetViewShiftY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    autoRotate: true,
    resumeTimer: 0 as number | ReturnType<typeof setTimeout>,
  });

  useEffect(() => {
    if (focusTarget) {
      camStateRef.current.targetLat = Math.max(-65, Math.min(65, focusTarget.lat));
      camStateRef.current.targetLng = focusTarget.lng;
      camStateRef.current.autoRotate = false;
    } else {
      camStateRef.current.autoRotate = true;
    }
  }, [focusTarget]);

  useEffect(() => {
    const baseDist = typeof window !== 'undefined' && window.innerWidth < 768 ? 5.3 : 4.55;
    if (globeMode === 'exploring') {
      camStateRef.current.targetDistance = 3.15;
      camStateRef.current.targetViewShiftY = -0.02;
    } else if (globeMode === 'search') {
      camStateRef.current.targetDistance = 3.65;
      camStateRef.current.targetViewShiftY = -0.27;
    } else {
      camStateRef.current.targetDistance = baseDist;
      camStateRef.current.targetViewShiftY = -0.04;
    }
  }, [globeMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100,
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight('#b8d4ff', 1.35));
    const sunLight = new THREE.DirectionalLight('#fff5e4', 1.35);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight('#60a5fa', 0.65);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Earth Sphere
    const earthTex = buildEarthTexture();
    const earthGeom = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      specular: new THREE.Color('#2d6cdf'),
      shininess: 18,
    });
    const earthMesh = new THREE.Mesh(earthGeom, earthMat);
    scene.add(earthMesh);

    // Atmospheric Fresnel Glow Shell
    const atmosGeom = new THREE.SphereGeometry(GLOBE_RADIUS * 1.13, 64, 64);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
          gl_FragColor = vec4(0.29, 0.62, 1.0, 1.0) * intensity * 0.85;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosMesh = new THREE.Mesh(atmosGeom, atmosMat);
    scene.add(atmosMesh);

    // Starfield
    const starCount = 750;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 12 + Math.random() * 24;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#e2e8f0',
      size: 0.085,
      transparent: true,
      opacity: 0.8,
    });
    const stars = new THREE.Points(starGeom, starMat);
    scene.add(stars);

    // Curved 3D Flight Arcs connecting preset hubs
    const arcPairs: [number, number][] = [
      [0, 7], // Kyoto <-> Seoul
      [0, 1], // Kyoto <-> Amalfi
      [1, 2], // Amalfi <-> Lisbon
      [2, 3], // Lisbon <-> Reykjavik
      [2, 4], // Lisbon <-> Marrakech
      [5, 1], // Paris <-> Amalfi
      [5, 6], // Paris <-> Cusco
    ];

    const arcDots: { curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; speed: number; offset: number }[] = [];

    arcPairs.forEach(([aIdx, bIdx], idx) => {
      const a = presetsRef.current[aIdx];
      const b = presetsRef.current[bIdx];
      if (!a || !b) return;
      const start = latLngToVector3(a.lat, a.lng, GLOBE_RADIUS * 1.005);
      const end = latLngToVector3(b.lat, b.lng, GLOBE_RADIUS * 1.005);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.16 + dist * 0.24);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(48);
      const lineGeom = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? '#FBBF24' : '#60A5FA',
        transparent: true,
        opacity: 0.36,
      });
      scene.add(new THREE.Line(lineGeom, lineMat));

      const dotMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 10, 10),
        new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? '#FDE68A' : '#93C5FD' }),
      );
      scene.add(dotMesh);
      arcDots.push({ curve, mesh: dotMesh, speed: 0.14 + idx * 0.02, offset: idx * 0.21 });
    });

    // Surface Pin Dots on 3D Globe
    presetsRef.current.forEach((p) => {
      const pos = latLngToVector3(p.lat, p.lng, GLOBE_RADIUS * 1.008);
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 12, 12),
        new THREE.MeshBasicMaterial({ color: '#FBBC04' }),
      );
      beacon.position.copy(pos);
      scene.add(beacon);
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.setViewOffset(w, h, 0, Math.round(h * camStateRef.current.viewShiftY), w, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Pointer drag & wheel zoom
    const domEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      if (globeModeRef.current === 'exploring') return;
      camStateRef.current.isDragging = true;
      camStateRef.current.autoRotate = false;
      camStateRef.current.lastX = e.clientX;
      camStateRef.current.lastY = e.clientY;
      clearTimeout(camStateRef.current.resumeTimer);
      domEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!camStateRef.current.isDragging || globeModeRef.current === 'exploring') return;
      const dx = e.clientX - camStateRef.current.lastX;
      const dy = e.clientY - camStateRef.current.lastY;
      camStateRef.current.lastX = e.clientX;
      camStateRef.current.lastY = e.clientY;
      camStateRef.current.targetLng -= dx * 0.35;
      camStateRef.current.targetLat = Math.max(
        -68,
        Math.min(68, camStateRef.current.targetLat + dy * 0.3),
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      camStateRef.current.isDragging = false;
      if (domEl.hasPointerCapture(e.pointerId)) {
        domEl.releasePointerCapture(e.pointerId);
      }
      clearTimeout(camStateRef.current.resumeTimer);
      camStateRef.current.resumeTimer = setTimeout(() => {
        if (!focusTargetRef.current && globeModeRef.current !== 'exploring') {
          camStateRef.current.autoRotate = true;
        }
      }, 3200);
    };

    const onWheel = (e: WheelEvent) => {
      if (globeModeRef.current === 'exploring') return;
      e.preventDefault();
      camStateRef.current.targetDistance = Math.max(
        2.9,
        Math.min(6.2, camStateRef.current.targetDistance + e.deltaY * 0.002),
      );
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const state = camStateRef.current;
      const mode = globeModeRef.current;

      if (state.autoRotate && !state.isDragging && mode !== 'exploring') {
        state.targetLng += 0.08;
      }

      // Shortest angular interpolation for longitude
      const lngDiff = ((state.targetLng - state.lng + 540) % 360) - 180;
      const ease = mode === 'exploring' ? 0.095 : 0.085;
      state.lng += lngDiff * ease;
      state.lat += (state.targetLat - state.lat) * ease;
      state.distance += (state.targetDistance - state.distance) * 0.085;
      state.viewShiftY += (state.targetViewShiftY - state.viewShiftY) * 0.09;

      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.setViewOffset(w, h, 0, Math.round(h * state.viewShiftY), w, h);
      camera.updateProjectionMatrix();

      const camPos = latLngToVector3(state.lat, state.lng, state.distance);
      camera.position.copy(camPos);
      camera.lookAt(0, 0, 0);

      stars.rotation.y = elapsed * 0.012;

      // Update animated beacons on flight arcs
      arcDots.forEach((dot) => {
        const t = (elapsed * dot.speed + dot.offset) % 1;
        dot.mesh.position.copy(dot.curve.getPointAt(t));
      });

      renderer.render(scene, camera);

      // Project 3D pins to 2D overlay coordinates
      const camDir = camera.position.clone().normalize();
      const nextPins: ProjectedPin[] = presetsRef.current.map((preset) => {
        const worldPos = latLngToVector3(preset.lat, preset.lng, GLOBE_RADIUS * 1.03);
        const normal = worldPos.clone().normalize();
        const dot = normal.dot(camDir);
        const projected = worldPos.clone().project(camera);
        return {
          preset,
          x: (projected.x * 0.5 + 0.5) * w,
          y: (-projected.y * 0.5 + 0.5) * h,
          visible: dot > 0.16 && mode !== 'exploring',
          scale: Math.max(0.75, Math.min(1.12, 0.7 + dot * 0.42)),
        };
      });
      setPins(nextPins);

      if (mode === 'exploring' && exploringTripRef.current) {
        const trip = exploringTripRef.current;
        const worldPos = latLngToVector3(trip.lat, trip.lng, GLOBE_RADIUS * 1.05);
        const dot = worldPos.clone().normalize().dot(camDir);
        const projected = worldPos.clone().project(camera);
        setExploringPin({
          x: (projected.x * 0.5 + 0.5) * w,
          y: (-projected.y * 0.5 + 0.5) * h,
          visible: dot > 0.1,
        });
      } else {
        setExploringPin(null);
      }
    };

    animate();

    const camState = camStateRef.current;

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(camState.resumeTimer);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      earthGeom.dispose();
      earthMat.dispose();
      earthTex.dispose();
      atmosGeom.dispose();
      atmosMat.dispose();
      starGeom.dispose();
      starMat.dispose();
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  const mascotColor = MASCOTS[activeMascot].accentHex;

  return (
    <div ref={containerRef} className="relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden">
      {/* Interactive 2D HTML Markers projected seamlessly onto 3D Globe */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {pins.map(({ preset, x, y, visible, scale }) => {
          if (!visible) return null;
          const isSelected = selectedPreset?.id === preset.id;
          const isSaved = savedCities.includes(preset.city);
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              onMouseEnter={() => onHoverPreset(preset)}
              onMouseLeave={() => onHoverPreset(null)}
              style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: `translate(-50%, -50%) scale(${isSelected ? 1.15 : scale})`,
              }}
              className="pointer-events-auto group absolute flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-shadow duration-200 focus:outline-none"
            >
              {/* Pulsing halo */}
              <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                <span
                  className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: isSelected ? '#EA4335' : mascotColor }}
                />
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white shadow"
                  style={{ backgroundColor: isSelected ? '#EA4335' : '#FBBC04' }}
                />
              </span>

              {/* Floating pill tag */}
              <span
                className={`flex items-center gap-1 rounded-full border px-2.5 py-1 backdrop-blur-md transition-all duration-200 ${
                  isSelected
                    ? 'border-amber-300 bg-white text-slate-900 shadow-lg'
                    : 'border-white/25 bg-slate-900/75 text-white group-hover:border-amber-300/80 group-hover:bg-white group-hover:text-slate-900'
                }`}
              >
                <span>{preset.emoji}</span>
                <span className="font-[family-name:var(--font-display)] tracking-wide whitespace-nowrap">
                  {preset.city}
                </span>
                {isSaved && <span className="text-amber-400">★</span>}
              </span>
            </button>
          );
        })}
        {/* Circular Photo Pin shown during Panel 3 Exploring Zoom */}
        {exploringPin && exploringPin.visible && exploringTrip && (
          <div
            style={{
              left: `${exploringPin.x}px`,
              top: `${exploringPin.y}px`,
              transform: 'translate(-50%, -62%)',
            }}
            className="pointer-events-none absolute z-30 flex flex-col items-center"
          >
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-2xl ring-4 ring-blue-400/50 sm:h-28 sm:w-28">
              <img
                src={exploringTrip.heroImage}
                alt={exploringTrip.city}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-2 rounded-full border border-white/50 bg-white px-4 py-1 font-[family-name:var(--font-display)] text-sm font-bold text-slate-900 shadow-lg">
              {exploringTrip.city}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
