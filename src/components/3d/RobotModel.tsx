import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Float } from "@react-three/drei";
import * as THREE from "three";

export default function RobotModel(props: any) {
    const group = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/model/Eva.glb");
    const sceneClone = scene.clone();

    return (
        <group ref={group} {...props} dispose={null}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
                <primitive
                    object={sceneClone}
                    scale={0.6}
                    position={[0, -1.0, 0]}
                    rotation={[0, -Math.PI / 4, 0]}
                />
            </Float>
        </group>
    );
}

useGLTF.preload("/model/Eva.glb");
