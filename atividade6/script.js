const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);
const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(4, 8, 5);
directionalLight.castShadow = true;
scene.add(directionalLight);

const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.position.y = -3;
plane.receiveShadow = true;
scene.add(plane);

const sphereGeometry = new THREE.SphereGeometry(1.2, 32, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0xff4500 });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.castShadow = true;
sphere.position.y = -1; 
scene.add(sphere);

const cubePivot = new THREE.Object3D();
const trianglePivot = new THREE.Object3D();
scene.add(cubePivot);
scene.add(trianglePivot);

const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x00ffff }); // Ciano
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.castShadow = true;
cube.position.x = 4; 
cubePivot.add(cube); 

const triangleGeometry = new THREE.BufferGeometry();
const vertices = new Float32Array([
   -1.0, -1.0,  0.0,
    1.0, -1.0,  0.0,
    0.0,  1.0,  0.0  
]);
triangleGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
triangleGeometry.computeVertexNormals();

const triangleMaterial = new THREE.MeshStandardMaterial({ color: 0xff00ff, side: THREE.DoubleSide });
const triangle = new THREE.Mesh(triangleGeometry, triangleMaterial);
triangle.castShadow = true;
triangle.position.x = -6;
triangle.position.y = 1;
trianglePivot.add(triangle);

camera.position.set(0, 4, 15);
controls.update();

let animationSpeed = 1.0;
const speedSlider = document.getElementById('speedControl');
speedSlider.addEventListener('input', (event) => {
    animationSpeed = parseFloat(event.target.value);
});

function animate() {
    requestAnimationFrame(animate);

    const baseRotation = 0.005 * animationSpeed;

    sphere.rotation.y += baseRotation * 0.5;
    cube.rotation.x += baseRotation;
    cube.rotation.y += baseRotation;
    triangle.rotation.z -= baseRotation * 2;

    cubePivot.rotation.y += baseRotation;
    trianglePivot.rotation.y += baseRotation * 0.7;

    controls.update();
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});