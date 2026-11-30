
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Text,
  useGLTF,
  useAnimations,
} from "@react-three/drei";
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
} from "react";
import * as THREE from "three";

type VisualObject = {
  label: string;
  icon?: string;
  assetKey?: string;
  modelUrl?: string;
  scale?: number;
  position?: [number, number, number];
  motion?: string;
};

type Props = {
  topic: string;
  visualObjects: VisualObject[];
};

function Real3DModel({
  object,
}: {
  object: VisualObject;
}) {
  const group = useRef<THREE.Group>(null);

  const gltf = useGLTF(object.modelUrl!);

  const clonedScene = useMemo(
    () => gltf.scene.clone(true),
    [gltf.scene]
  );

  const { actions } = useAnimations(
    gltf.animations,
    group
  );

  // Automatically center and resize the 3D model
  useEffect(() => {
    const box = new THREE.Box3().setFromObject(
      clonedScene
    );

    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    clonedScene.position.sub(center);

    const largestDimension = Math.max(
      size.x,
      size.y,
      size.z
    );

    if (largestDimension > 0) {
      clonedScene.scale.setScalar(
        4 / largestDimension
      );
    }
  }, [clonedScene]);

  // Play the model's first available animation
  useEffect(() => {
    const firstAnimation = Object.values(actions)[0];

    if (firstAnimation) {
      firstAnimation.reset().fadeIn(0.4).play();
    }

    return () => {
      Object.values(actions).forEach((action) => {
        action?.fadeOut(0.2);
      });
    };
  }, [actions]);

  // Additional motion effects
  useFrame((state) => {
    if (!group.current) return;

    const time = state.clock.elapsedTime;

    if (object.motion === "rotate") {
      group.current.rotation.y = time * 0.5;
    }

    if (object.motion === "float") {
      group.current.position.y =
        (object.position?.[1] || 0) +
        Math.sin(time * 1.5) * 0.12;
    }

    if (object.motion === "pulse") {
      const pulse =
        1 + Math.sin(time * 2) * 0.05;

      group.current.scale.setScalar(
        (object.scale || 1) * pulse
      );
    }
  });

  return (
    <group
      ref={group}
      position={object.position || [0, 0, 0]}
      scale={object.scale || 1}
    >
      <primitive
        object={clonedScene}
        dispose={null}
      />
    </group>
  );
}

function SceneContent({
  topic,
  visualObjects,
}: Props) {
  const models = visualObjects.filter(
    (object) => object.modelUrl
  );

  return (
    <>
      <ambientLight intensity={1.8} />

      <directionalLight
        position={[5, 8, 6]}
        intensity={2.5}
      />

      <Text
        position={[0, 3.5, 0]}
        fontSize={0.38}
        color="#67e8f9"
        anchorX="center"
        maxWidth={8}
      >
        {topic}
      </Text>

      {models.map((object, index) => (
        <Suspense
          key={`${object.assetKey || object.label}-${index}`}
          fallback={null}
        >
          <Real3DModel object={object} />
        </Suspense>
      ))}

      {models.length === 0 && (
        <Text
          position={[0, 0, 0]}
          fontSize={0.22}
          color="white"
          anchorX="center"
          textAlign="center"
          maxWidth={6}
        >
          {"No relevant 3D model was found for this topic."}
        </Text>
      )}

      <OrbitControls
        enableZoom
        enableRotate
        enablePan
        minDistance={2}
        maxDistance={20}
        target={[0, 0, 0]}
      />
    </>
  );
}

export default function ThreeDScene({
  topic,
  visualObjects,
}: Props) {
  return (
    <div
      style={{
        width: "100%",
        height: "480px",
        background: "#080d25",
        borderRadius: "20px",
        overflow: "hidden",
      }}
    >
      <Canvas
        camera={{
          position: [0, 0, 9],
          fov: 50,
        }}
      >
        <color
          attach="background"
          args={["#080d25"]}
        />

        <Suspense fallback={null}>
          <SceneContent
            topic={topic}
            visualObjects={visualObjects || []}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
