





import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// ----------------------
// CENA
// ----------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 1.5, 3);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
const container = document.getElementById("meuCuboContainer");
container.appendChild(renderer.domElement);

// Ajustar o tamanho do renderer para a div
renderer.setSize(container.clientWidth, container.clientHeight);
camera.aspect = container.clientWidth / container.clientHeight;
camera.updateProjectionMatrix();
// LUZES
scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.5));

const dir = new THREE.DirectionalLight(0xffffff, 2);
dir.position.set(5, 10, 7);
scene.add(dir);

// CONTROLES
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// ----------------------
// CARREGAR GLB
// ----------------------
const loader = new GLTFLoader();

loader.load('src/cubo_do_blender.glb', (gltf) => {
  const model = gltf.scene;
  scene.add(model);

  // Mudar cor individual de cada mesh com tons suaves
  
  model.getObjectByName("Cube_2").material.color.set("#2D570B"); // verde claro/trás
  model.getObjectByName("Cube_3").material.color.set("#4B0B57"); // azul claro/frent
  model.getObjectByName("Cube_4").material.color.set("#571A2D"); // amarelo claro/cima
  model.getObjectByName("Cube_5").material.color.set("#ff9999"); // rosa claro/esquerda
  model.getObjectByName("Cube001").material.color.set("#FF004C"); // ciano claro/duas partes
});
// ----------------------
// ANIMAÇÃO
// ----------------------
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// RESPONSIVO
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

model.traverse((obj) => {
  if (obj.isMesh) {
    console.log("Mesh encontrada:", obj.name);
  }
});