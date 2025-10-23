const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; 
controls.dampingFactor = 0.05;

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.22);
directionalLight.position.set(1, 2, 3);
scene.add(directionalLight);
const ambientLight = new THREE.AmbientLight(0x404040, 0.8);
scene.add(ambientLight);

const textureLoader = new THREE.TextureLoader();

const texture = textureLoader.load('./img.png');
const cubeMaterial = new THREE.MeshStandardMaterial({ map: texture });
const cubeGeometry = new THREE.BoxGeometry(1.2, 1.2, 1.2);
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.position.x = -2.5;
scene.add(cube);

const sphereGeometry = new THREE.SphereGeometry(1.3, 32, 32);
const textureSphere = textureLoader.load('./terra.png');
const sphereMaterial = new THREE.MeshStandardMaterial({ map: textureSphere });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.x = 2.5;
scene.add(sphere);

camera.position.z = 10;

let animationSpeed = 1.0; 
const speedSlider = document.getElementById('speedControl');

speedSlider.addEventListener('input', (event) => {
    animationSpeed = parseFloat(event.target.value);
});


function animate() {
    requestAnimationFrame(animate);

    const rotationAmount = 0.005 * animationSpeed;

    cube.rotation.x += rotationAmount;
    cube.rotation.y += rotationAmount;

    sphere.rotation.y += rotationAmount * 2; // Gira a esfera 2x mais rápido

    controls.update();

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});