import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear la escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear los tres cubos con diferentes colores
const geometry = new THREE.BoxGeometry(1, 1, 1);

const material1 = new THREE.MeshStandardMaterial({ color: 0x00ff00 }); // Verde
const material2 = new THREE.MeshStandardMaterial({ color: 0x800080 }); // MORADO
const material3 = new THREE.MeshStandardMaterial({ color: 0x00BFFF }); // Azul

const cube1 = new THREE.Mesh(geometry, material1);
const cube2 = new THREE.Mesh(geometry, material2);
const cube3 = new THREE.Mesh(geometry, material3);

// Posiciones de los cubos (centrados, pero separados en el eje X)
cube1.position.x = -2; // Izquierda
cube2.position.x = 0;  // Centro
cube3.position.x = 2;  // Derecha

// Agregar los cubos a la escena
scene.add(cube1);
scene.add(cube2);
scene.add(cube3);

// Agregar luz direccional
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

// Posicionar la cámara
camera.position.z = 5;

// Función de animación con rotación y renderizado
function animate() {
    cube1.rotation.x += 0.01;
    cube1.rotation.y += 0.01;

    cube2.rotation.x += 0.03;
    cube2.rotation.y += 0.03;

    cube3.rotation.x += 0.05;
    cube3.rotation.y += 0.05;

    renderer.render(scene, camera);
}

// Iniciar la animación
renderer.setAnimationLoop(animate);
