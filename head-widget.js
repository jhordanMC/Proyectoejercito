(function () {
  if (window.Head3DWidget) return;
  window.Head3DWidget = {};

  // ===== Crear contenedor flotante =====
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.bottom = "0";
  container.style.right = "0";
  container.style.width = "320px";
  container.style.height = "320px";
  container.style.pointerEvents = "none";
  container.style.zIndex = "9999";
  document.body.appendChild(container);

  // ===== Cargar Three.js dinámicamente =====
  const script1 = document.createElement("script");
  script1.src = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";
  document.head.appendChild(script1);

  const script2 = document.createElement("script");
  script2.src = "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/js/loaders/GLTFLoader.js";
  document.head.appendChild(script2);

  script2.onload = () => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(320, 320);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // ===== Luces =====
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(2, 2, 2);
    scene.add(dirLight);

    // ===== Cargar modelo =====
    const loader = new THREE.GLTFLoader();
    let head;

    loader.load("cabezareconstruida.glb", (gltf) => {
      head = gltf.scene;
      head.scale.set(0.6, 0.6, 0.6);
      head.position.set(0.6, -0.6, 0);
      scene.add(head);
    });

    // ===== Seguimiento del mouse =====
    let mouseX = 0, mouseY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    // ===== Animación =====
    function animate() {
      requestAnimationFrame(animate);

      if (head) {
        head.rotation.y += ((mouseX * 0.8) - head.rotation.y) * 0.05;
        head.rotation.x += ((mouseY * 0.4) - head.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
    }

    animate();
  };
})();
