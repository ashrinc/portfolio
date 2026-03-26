"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points } from "@react-three/drei";
import * as THREE from "three";

function ParticleSwarm() {
  const ref = useRef<THREE.Points>(null);
  
  const particleCount = 4000;
  
  const originalPositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Create a dense core and a sparse outer shell
      const radius = 3 + Math.pow(Math.random(), 3) * 7;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta); // x
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta); // y
      arr[i * 3 + 2] = radius * Math.cos(phi); // z
    }
    return arr;
  }, []);

  const positions = useMemo(() => new Float32Array(originalPositions), [originalPositions]);
  const velocities = useMemo(() => new Float32Array(particleCount * 3).fill(0), []);

  const colors = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    const colorRed = new THREE.Color("#ff0033");
    const colorBlue = new THREE.Color("#00f2ff");
    
    for (let i = 0; i < particleCount; i++) {
      const isRed = Math.random() > 0.4;
      const mixedColor = isRed ? colorRed : colorBlue;
      
      // Introduce slight brightness variations
      const intensity = 0.5 + Math.random() * 0.5;
      
      arr[i * 3] = mixedColor.r * intensity;
      arr[i * 3 + 1] = mixedColor.g * intensity;
      arr[i * 3 + 2] = mixedColor.b * intensity;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      // Base rotation
      ref.current.rotation.x -= delta * 0.05;
      ref.current.rotation.y -= delta * 0.08;
      
      // Calculate mouse 3D position intersecting Z=0 plane (if pointer moved from 0,0)
      let mouseLocal = new THREE.Vector3(9999, 9999, 9999);
      if (Math.abs(state.pointer.x) > 0.01 || Math.abs(state.pointer.y) > 0.01) {
        const vector = new THREE.Vector3(state.pointer.x, state.pointer.y, 0.5);
        vector.unproject(state.camera);
        const dir = vector.sub(state.camera.position).normalize();
        const distance = -state.camera.position.z / dir.z;
        mouseLocal = state.camera.position.clone().add(dir.multiplyScalar(distance));
        
        // Transform the 3D mouse pos into the local space of the rotating points group
        ref.current.worldToLocal(mouseLocal);
      }

      // Physics properties for particles
      const repelDist = 2.5; 
      const repelStrength = 15;
      const returnStrength = 2; 
      const friction = 0.85;

      const posArray = ref.current.geometry.attributes.position.array as Float32Array;

      // Update positions for each particle based on distance to mouse
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        let cx = posArray[i3];
        let cy = posArray[i3 + 1];
        let cz = posArray[i3 + 2];
        
        const ox = originalPositions[i3];
        const oy = originalPositions[i3 + 1];
        const oz = originalPositions[i3 + 2];
        
        let vx = velocities[i3];
        let vy = velocities[i3 + 1];
        let vz = velocities[i3 + 2];

        // Repel from mouse pointer
        const dx = cx - mouseLocal.x;
        const dy = cy - mouseLocal.y;
        const dz = cz - mouseLocal.z;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < repelDist * repelDist) {
          const dist = Math.sqrt(distSq);
          const force = (repelDist - dist) / repelDist;
          vx += (dx / dist) * force * repelStrength * delta;
          vy += (dy / dist) * force * repelStrength * delta;
          vz += (dz / dist) * force * repelStrength * delta;
        }

        // Spring back to original position
        vx += (ox - cx) * returnStrength * delta;
        vy += (oy - cy) * returnStrength * delta;
        vz += (oz - cz) * returnStrength * delta;

        // Apply friction
        vx *= friction;
        vy *= friction;
        vz *= friction;

        // Update velocity and physical arrays
        velocities[i3] = vx;
        velocities[i3 + 1] = vy;
        velocities[i3 + 2] = vz;

        posArray[i3] = cx + vx;
        posArray[i3 + 1] = cy + vy;
        posArray[i3 + 2] = cz + vz;
      }
      
      // Tell React Three Fiber to re-render the attributes
      ref.current.geometry.attributes.position.needsUpdate = true;
      
      // Parallax translation based on mouse pointer to simulate 3D depth
      const targetX = -state.pointer.x * 1.5;
      const targetY = -state.pointer.y * 1.5;
      ref.current.position.x += (targetX - ref.current.position.x) * 0.05;
      ref.current.position.y += (targetY - ref.current.position.y) * 0.05;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.035}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

export function HeroParticleField() {
  return (
    <div className="absolute inset-0 w-full h-full z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <fog attach="fog" args={["#000000", 5, 15]} />
        <ParticleSwarm />
      </Canvas>
    </div>
  );
}
