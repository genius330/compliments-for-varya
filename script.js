// Комплименты на разных языках
const compliments = [
    // Russian
    "Варя, ты как солнце в пасмурный день! 🌞",
    "Твоя улыбка способна осветить весь мир!",
    "Варя, ты настоящая волшебница!",
    "Ты - воплощение грации и изящества",
    "Твоя красота завораживает всех вокруг",
    "Варя, ты - драгоценный камень среди людей",
    "С тобой даже самый обычный день становится особенным",
    "Ты вдохновляешь всех, кто тебя знает",
    "Варя, ты - как лучик света в темном царстве",
    "Твоя доброта искрится, как звезды в ночи",
    
    // English
    "Varya, you're absolutely stunning! 💖",
    "Your smile lights up the entire room",
    "You're a true goddess among mortals",
    "You make the world a more beautiful place",
    "Your presence is a gift to everyone",
    "You're like a ray of sunshine on a cloudy day",
    "You have a heart of gold",
    "You're incredibly inspiring",
    "You're a masterpiece of nature",
    "You're the definition of elegance",
    
    // French
    "Varya, tu es magnifique! 🌹",
    "Tu es aussi belle que la fleur de lys",
    "Ton sourire est comme une mélodie douce",
    "Tu es une perle rare dans ce monde",
    "Tu es gracieuse comme une ballerine",
    
    // Spanish
    "¡Varya, eres preciosa! 🌺",
    "Eres tan hermosa como una rosa",
    "Tu belleza es como una obra de arte",
    "Eres una reina entre reinas",
    "Tu encanto es irresistible",
    
    // German
    "Varya, du bist wunderschön! 🌟",
    "Du bist wie ein Schmetterling im Frühling",
    "Deine Schönheit ist bezaubernd",
    "Du bist einzigartig und besonders"
];

let currentComplimentIndex = 0;
let intervalId;
let isPaused = false;
let speed = 2000; // ms
let counter = 0;

// Initialize 3D scene
function init3DScene() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('scene-container').appendChild(renderer.domElement);
    
    // Create floating hearts
    const hearts = [];
    for (let i = 0; i < 50; i++) {
        const heartGeometry = new THREE.TorusKnotGeometry(0.5, 0.2, 100, 16);
        const heartMaterial = new THREE.MeshBasicMaterial({ 
            color: Math.random() * 0xffffff,
            wireframe: true
        });
        const heart = new THREE.Mesh(heartGeometry, heartMaterial);
        
        heart.position.x = (Math.random() - 0.5) * 20;
        heart.position.y = (Math.random() - 0.5) * 20;
        heart.position.z = (Math.random() - 0.5) * 20;
        
        heart.rotation.x = Math.random() * Math.PI;
        heart.rotation.y = Math.random() * Math.PI;
        
        scene.add(heart);
        hearts.push({
            mesh: heart,
            speedX: (Math.random() - 0.5) * 0.02,
            speedY: (Math.random() - 0.5) * 0.02,
            speedZ: (Math.random() - 0.5) * 0.02
        });
    }
    
    camera.position.z = 10;
    
    function animate() {
        requestAnimationFrame(animate);
        
        hearts.forEach(heart => {
            heart.mesh.rotation.x += heart.speedX;
            heart.mesh.rotation.y += heart.speedY;
            heart.mesh.rotation.z += heart.speedZ;
            
            heart.mesh.position.x += Math.sin(Date.now() * 0.001 + heart.mesh.position.x) * 0.01;
            heart.mesh.position.y += Math.cos(Date.now() * 0.001 + heart.mesh.position.y) * 0.01;
            heart.mesh.position.z += Math.sin(Date.now() * 0.001 + heart.mesh.position.z) * 0.01;
        });
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
        particlesContainer.appendChild(particle);
    }
}

// Show compliment
function showCompliment() {
    if (!isPaused) {
        const complimentElement = document.getElementById('compliment-text');
        const counterElement = document.getElementById('counter');
        
        complimentElement.textContent = compliments[currentComplimentIndex];
        complimentElement.style.animation = 'none';
        setTimeout(() => {
            complimentElement.style.animation = 'glow 2s ease-in-out infinite alternate';
        }, 10);
        
        counter++;
        counterElement.textContent = counter;
        
        currentComplimentIndex = (currentComplimentIndex + 1) % compliments.length;
    }
}

// Initialize everything
function init() {
    createParticles();
    init3DScene();
    
    // Start the compliment loop
    intervalId = setInterval(showCompliment, speed);
    
    // Event listeners for buttons
    document.getElementById('pause-btn').addEventListener('click', () => {
        isPaused = !isPaused;
        document.getElementById('pause-btn').textContent = isPaused ? '▶️ Продолжить' : '⏸️ Пауза';
    });
    
    document.getElementById('speed-btn').addEventListener('click', () => {
        speed = speed === 2000 ? 1000 : speed === 1000 ? 500 : 2000;
        clearInterval(intervalId);
        intervalId = setInterval(showCompliment, speed);
        document.getElementById('speed-btn').textContent = 
            speed === 2000 ? '⏩ Скорость' : 
            speed === 1000 ? '⚡ Быстрее' : '🚀 Молниеносно';
    });
    
    // Initial compliment
    showCompliment();
}

// Start everything when page loads
window.addEventListener('load', init);