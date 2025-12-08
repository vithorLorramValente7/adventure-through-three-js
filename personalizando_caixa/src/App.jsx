import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Modelo3D({ url, coresMateriais }) {
  const { scene, materials } = useGLTF(url);

  // Alterar cores de acordo com o estado
  Object.entries(coresMateriais).forEach(([matNome, cor]) => {
    if (materials[matNome]) {
      materials[matNome].color.set(cor);
    }
  });

  return <primitive object={scene} scale={1} />;
}

export default function App() {
  const [cores, setCores] = useState({
    "Material.001": "red",
    "Material.002": "blue",
    "Material.003": "green",
    "Material.004": "yellow",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Canvas style={{ width: "50vw", height: "50vh" }} camera={{ position: [0, 2, 5], fov: 60 }}>
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Modelo3D url="/models/caixa_pronta_colorida.glb" coresMateriais={cores} />
        <OrbitControls />
      </Canvas>

      <div style={{ marginTop: 20 }}>
        <p>Mudar Material.001</p>
        <button onClick={() => setCores({ ...cores, "Material.001": "#222222" })}>preto</button>
        <button onClick={() => setCores({ ...cores, "Material.001": "#2A7DF0" })}>Azul</button>
        <button onClick={() => setCores({ ...cores, "Material.001": "#CB0019" })}>vermelho</button>
      </div>

      <div style={{ marginTop: 20 }}>
        <h2>dir</h2>
        <button onClick={() => setCores({ ...cores, "Material.002": "#CB0019" })}>vermelho</button>
        <button onClick={() => setCores({ ...cores, "Material.002": "#FFB200" })}>Amarelo</button>
        <h2>front</h2>
        <button onClick={() => setCores({ ...cores, "Material.003": "#F5F5F5" })}>branco</button>
        <button onClick={() => setCores({ ...cores, "Material.003": "#2A7DF0" })}>azul</button>
        <h2>esq</h2>
        <button onClick={() => setCores({ ...cores, "Material.004": "#222222" })}>preto</button>
        <button onClick={() => setCores({ ...cores, "Material.004": "#3DAE00" })}>verde</button>
      
      </div>
    </div>
  );
}
