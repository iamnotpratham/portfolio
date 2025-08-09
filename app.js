// Three.js Freelancer Landing Page JavaScript

// Global variables for Three.js scenes
let scenes = {};
let animationFrames = {};

document.addEventListener('DOMContentLoaded', function() {
    // Check WebGL support
    if (!isWebGLAvailable()) {
        console.warn('WebGL not supported, falling back to CSS animations');
        addFallbackAnimations();
        initRegularFunctionality();
        return;
    }

    // Initialize all 3D scenes
    initHero3D();
    initProfile3D();
    initAbout3D();
    initServices3D();
    initBenefits3D();
    initContact3D();
    
    // Initialize regular functionality
    initRegularFunctionality();
    
    // Handle window resize for all scenes
    window.addEventListener('resize', handleGlobalResize);
    
    // Start animation loop
    animate();
    
    console.log('Three.js Freelancer Landing Page initialized successfully! 🚀✨');
});

// WebGL availability check
function isWebGLAvailable() {
    try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        return !!context;
    } catch (e) {
        return false;
    }
}

// Fallback animations for non-WebGL browsers
function addFallbackAnimations() {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.background = 'linear-gradient(135deg, var(--color-bg-1) 0%, var(--color-bg-3) 50%, var(--color-bg-5) 100%)';
    }
    
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.classList.add('float');
    });
    
    const profilePlaceholder = document.querySelector('.profile-3d');
    if (profilePlaceholder) {
        profilePlaceholder.innerHTML = '<div class="placeholder-icon rotate-slow">🎯</div>';
        profilePlaceholder.style.cssText = `
            width: 250px;
            height: 250px;
            border-radius: 50%;
            background: linear-gradient(45deg, var(--color-primary), var(--color-teal-300));
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 80px;
        `;
    }
}

// Initialize Hero 3D Background
function initHero3D() {
    const canvas = document.getElementById('hero3d');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x000000, 0);
    
    // Create floating geometric shapes
    const shapes = [];
    const geometries = [
        new THREE.SphereGeometry(0.5, 16, 16),
        new THREE.BoxGeometry(0.8, 0.8, 0.8),
        new THREE.OctahedronGeometry(0.6),
        new THREE.TetrahedronGeometry(0.7)
    ];
    
    const materials = [
        new THREE.MeshPhongMaterial({ color: 0x1FB8CD, transparent: true, opacity: 0.3 }),
        new THREE.MeshPhongMaterial({ color: 0x32B8DD, transparent: true, opacity: 0.25 }),
        new THREE.MeshPhongMaterial({ color: 0x2d9eb2, transparent: true, opacity: 0.2 }),
        new THREE.MeshPhongMaterial({ color: 0x218095, transparent: true, opacity: 0.35 })
    ];
    
    // Create multiple floating shapes
    for (let i = 0; i < 15; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = materials[Math.floor(Math.random() * materials.length)];
        const shape = new THREE.Mesh(geometry, material);
        
        shape.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        );
        
        shape.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        
        shape.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02
            },
            floatSpeed: Math.random() * 0.01 + 0.005,
            floatOffset: Math.random() * Math.PI * 2
        };
        
        shapes.push(shape);
        scene.add(shape);
    }
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(1, 1, 0.5);
    scene.add(directionalLight);
    
    camera.position.z = 8;
    
    scenes.hero = { scene, camera, renderer, shapes };
}

// Initialize Profile 3D
function initProfile3D() {
    const canvas = document.getElementById('profile3d');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(250, 250);
    renderer.setClearColor(0x000000, 0);
    
    // Create a stylized avatar representation
    const group = new THREE.Group();
    
    // Head (sphere)
    const headGeometry = new THREE.SphereGeometry(1, 32, 32);
    const headMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x1FB8CD, 
        transparent: true, 
        opacity: 0.8,
        shininess: 100
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    group.add(head);
    
    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.3, 0.2, 0.8);
    rightEye.position.set(0.3, 0.2, 0.8);
    group.add(leftEye, rightEye);
    
    // Add floating particles around the head
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 50;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({ 
        color: 0x32B8DD, 
        size: 0.05,
        transparent: true,
        opacity: 0.6
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);
    
    scene.add(group);
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(2, 2, 2);
    scene.add(directionalLight);
    
    camera.position.z = 5;
    
    scenes.profile = { scene, camera, renderer, group, particles };
}

// Initialize About 3D
function initAbout3D() {
    const canvas = document.getElementById('about3d');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(200, 200);
    renderer.setClearColor(0x000000, 0);
    
    // Create a rotating cube with different faces
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    
    // Create materials for each face
    const materials = [
        new THREE.MeshPhongMaterial({ color: 0x1FB8CD, transparent: true, opacity: 0.8 }),
        new THREE.MeshPhongMaterial({ color: 0x32B8DD, transparent: true, opacity: 0.8 }),
        new THREE.MeshPhongMaterial({ color: 0x2d9eb2, transparent: true, opacity: 0.8 }),
        new THREE.MeshPhongMaterial({ color: 0x218095, transparent: true, opacity: 0.8 }),
        new THREE.MeshPhongMaterial({ color: 0x1d6b7a, transparent: true, opacity: 0.8 }),
        new THREE.MeshPhongMaterial({ color: 0x29829a, transparent: true, opacity: 0.8 })
    ];
    
    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);
    
    // Add wireframe overlay
    const wireframe = new THREE.WireframeGeometry(geometry);
    const line = new THREE.LineSegments(wireframe, new THREE.LineBasicMaterial({ color: 0x1FB8CD, opacity: 0.3, transparent: true }));
    scene.add(line);
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    camera.position.z = 5;
    
    scenes.about = { scene, camera, renderer, cube, line };
}

// Initialize Services 3D
function initServices3D() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        const canvas = card.querySelector('.service-canvas');
        if (!canvas) return;
        
        const shape = card.getAttribute('data-shape');
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        
        renderer.setSize(80, 80);
        renderer.setClearColor(0x000000, 0);
        
        let geometry;
        switch (shape) {
            case 'cube':
                geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
                break;
            case 'sphere':
                geometry = new THREE.SphereGeometry(1, 16, 16);
                break;
            case 'pyramid':
                geometry = new THREE.TetrahedronGeometry(1.2);
                break;
            case 'torus':
                geometry = new THREE.TorusGeometry(0.8, 0.3, 8, 16);
                break;
            default:
                geometry = new THREE.BoxGeometry(1, 1, 1);
        }
        
        const material = new THREE.MeshPhongMaterial({ 
            color: 0x1FB8CD, 
            transparent: true, 
            opacity: 0.7,
            shininess: 100
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        
        // Add wireframe
        const wireframe = new THREE.WireframeGeometry(geometry);
        const line = new THREE.LineSegments(
            wireframe, 
            new THREE.LineBasicMaterial({ color: 0x32B8DD, transparent: true, opacity: 0.5 })
        );
        scene.add(line);
        
        // Add lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);
        
        camera.position.z = 3;
        
        scenes[`service${index}`] = { scene, camera, renderer, mesh, line };
        
        // Add hover interaction
        card.addEventListener('mouseenter', () => {
            if (scenes[`service${index}`]) {
                scenes[`service${index}`].isHovered = true;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (scenes[`service${index}`]) {
                scenes[`service${index}`].isHovered = false;
            }
        });
    });
}

// Initialize Benefits 3D
function initBenefits3D() {
    const canvas = document.getElementById('benefits3d');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x000000, 0);
    
    // Create orbiting elements
    const orbitingElements = [];
    const centerGroup = new THREE.Group();
    
    // Central core
    const coreGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const coreMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x1FB8CD, 
        transparent: true, 
        opacity: 0.6,
        emissive: 0x1FB8CD,
        emissiveIntensity: 0.1
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    centerGroup.add(core);
    
    // Create 6 orbiting elements for 6 benefits
    for (let i = 0; i < 6; i++) {
        const elementGeometry = new THREE.OctahedronGeometry(0.2);
        const elementMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x32B8DD, 
            transparent: true, 
            opacity: 0.7 
        });
        const element = new THREE.Mesh(elementGeometry, elementMaterial);
        
        const angle = (i / 6) * Math.PI * 2;
        const radius = 2;
        element.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 0.5) * 0.5,
            Math.sin(angle) * radius
        );
        
        element.userData = {
            angle: angle,
            radius: radius,
            speed: 0.01 + i * 0.002
        };
        
        orbitingElements.push(element);
        centerGroup.add(element);
    }
    
    scene.add(centerGroup);
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(2, 2, 2);
    scene.add(directionalLight);
    
    camera.position.set(0, 2, 5);
    camera.lookAt(0, 0, 0);
    
    scenes.benefits = { scene, camera, renderer, centerGroup, orbitingElements };
}

// Initialize Contact 3D
function initContact3D() {
    const canvas = document.getElementById('contact3d');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(100, 100);
    renderer.setClearColor(0x000000, 0);
    
    // Create particle system for form interaction
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 30;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 4;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
        
        const color = new THREE.Color(0x1FB8CD);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    
    camera.position.z = 3;
    
    scenes.contact = { scene, camera, renderer, particles };
}

// Global animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const time = Date.now() * 0.001;
    
    // Animate hero scene
    if (scenes.hero) {
        scenes.hero.shapes.forEach(shape => {
            shape.rotation.x += shape.userData.rotationSpeed.x;
            shape.rotation.y += shape.userData.rotationSpeed.y;
            shape.rotation.z += shape.userData.rotationSpeed.z;
            shape.position.y += Math.sin(time * shape.userData.floatSpeed + shape.userData.floatOffset) * 0.01;
        });
        scenes.hero.renderer.render(scenes.hero.scene, scenes.hero.camera);
    }
    
    // Animate profile scene
    if (scenes.profile) {
        scenes.profile.group.rotation.y += 0.01;
        scenes.profile.particles.rotation.x += 0.005;
        scenes.profile.particles.rotation.y -= 0.01;
        scenes.profile.renderer.render(scenes.profile.scene, scenes.profile.camera);
    }
    
    // Animate about scene
    if (scenes.about) {
        scenes.about.cube.rotation.x += 0.01;
        scenes.about.cube.rotation.y += 0.015;
        scenes.about.line.rotation.x += 0.01;
        scenes.about.line.rotation.y += 0.015;
        scenes.about.renderer.render(scenes.about.scene, scenes.about.camera);
    }
    
    // Animate service scenes
    Object.keys(scenes).forEach(key => {
        if (key.startsWith('service')) {
            const scene = scenes[key];
            const speed = scene.isHovered ? 0.05 : 0.02;
            scene.mesh.rotation.x += speed * 0.7;
            scene.mesh.rotation.y += speed;
            scene.line.rotation.x += speed * 0.7;
            scene.line.rotation.y += speed;
            scene.renderer.render(scene.scene, scene.camera);
        }
    });
    
    // Animate benefits scene
    if (scenes.benefits) {
        scenes.benefits.centerGroup.rotation.y += 0.005;
        scenes.benefits.orbitingElements.forEach((element, i) => {
            const userData = element.userData;
            userData.angle += userData.speed;
            element.position.set(
                Math.cos(userData.angle) * userData.radius,
                Math.sin(userData.angle * 0.5) * 0.5,
                Math.sin(userData.angle) * userData.radius
            );
            element.rotation.x += 0.02;
            element.rotation.y += 0.01;
        });
        scenes.benefits.renderer.render(scenes.benefits.scene, scenes.benefits.camera);
    }
    
    // Animate contact scene
    if (scenes.contact) {
        scenes.contact.particles.rotation.x += 0.01;
        scenes.contact.particles.rotation.y += 0.005;
        scenes.contact.renderer.render(scenes.contact.scene, scenes.contact.camera);
    }
}

// Handle window resize for all scenes

function initCursorShower() {
    document.addEventListener('mousemove', function(e) {
        // To avoid creating too many particles and slowing down the browser,
        // let's add a little randomness to when we create a particle.
        if (Math.random() > 0.75) {
            return;
        }

        let particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.left = (e.pageX + (Math.random() - 0.5) * 10) + 'px';
        particle.style.top = (e.pageY + (Math.random() - 0.5) * 10) + 'px';
        particle.style.width = (Math.random() * 3 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = `hsl(${Math.random() * 60 + 170}, 70%, 70%)`; // a nice teal/cyan range
        particle.style.borderRadius = '50%';
        particle.style.zIndex = '9999';
        particle.style.pointerEvents = 'none';
        document.body.appendChild(particle);

        let animation = particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 40}px, ${Math.random() * 100 + 100}px) scale(0)`, opacity: 0 }
        ], {
            duration: Math.random() * 1000 + 1000,
            easing: 'ease-out'
        });

        animation.onfinish = function() {
            particle.remove();
        };
    });
}

function handleGlobalResize() {
    // Resize hero scene
    if (scenes.hero) {
        const canvas = document.getElementById('hero3d');
        if (canvas) {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            scenes.hero.camera.aspect = width / height;
            scenes.hero.camera.updateProjectionMatrix();
            scenes.hero.renderer.setSize(width, height);
        }
    }
    
    // Resize benefits scene
    if (scenes.benefits) {
        const canvas = document.getElementById('benefits3d');
        if (canvas) {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            scenes.benefits.camera.aspect = width / height;
            scenes.benefits.camera.updateProjectionMatrix();
            scenes.benefits.renderer.setSize(width, height);
        }
    }
}

// Initialize Regular Functionality (non-3D)
function initRegularFunctionality() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // Smooth Scrolling - Fixed implementation
    function scrollToSection(targetId) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Fixed Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links that start with #
            if (href && href.startsWith('#')) {
                e.preventDefault();
                scrollToSection(href);
            }
            // Let external links (like WhatsApp) work normally
        });
    });

    // CTA Button Handlers - Fixed
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        // Handle buttons and links with specific text content
        if (target.tagName === 'BUTTON' || target.classList.contains('btn')) {
            const buttonText = target.textContent.toLowerCase().trim();
            
            // Don't interfere with WhatsApp links
            if (target.href && target.href.includes('wa.me')) {
                return; // Let it work normally
            }
            
            if (buttonText.includes('start') || 
                buttonText.includes('project') ||
                buttonText.includes('hire')) {
                e.preventDefault();
                scrollToSection('#contact');
            } else if (buttonText.includes('view') || 
                      buttonText.includes('approach') ||
                      buttonText.includes('portfolio')) {
                e.preventDefault();
                scrollToSection('#about');
            }
        }
    });

    // Active Navigation
    const sections = document.querySelectorAll('section[id]');
    const navigationLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function setActiveNavLink() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navigationLinks.forEach(link => {
                    link.classList.remove('active');
                });

                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    function handleNavbarScroll() {
        const scrollTop = window.pageYOffset;
        
        if (navbar) {
            if (scrollTop > 100) {
                navbar.style.background = 'rgba(252, 252, 249, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(252, 252, 249, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
        setActiveNavLink();
    }

    // Contact Form Handling - Fixed
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear any existing messages
            clearFormMessages();
            
            // Get form data
            const formData = new FormData(this);
            const formValues = {};
            
            for (let [key, value] of formData.entries()) {
                formValues[key] = value.trim();
            }
            
            // Validate form
            if (!validateForm(formValues)) {
                return;
            }
            
            // Show loading state
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                showSuccessMessage();
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }

    function clearFormMessages() {
        const existingMessages = document.querySelectorAll('.form-error, .form-success');
        existingMessages.forEach(msg => msg.remove());
        
        const inputs = contactForm?.querySelectorAll('.form-control');
        if (inputs) {
            inputs.forEach(input => {
                input.style.borderColor = '';
                input.style.boxShadow = '';
            });
        }
    }

    function validateForm(values) {
        const errors = [];
        
        if (!values.name || values.name.length < 2) {
            errors.push('Please enter your full name (at least 2 characters)');
            highlightField('name');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!values.email || !emailRegex.test(values.email)) {
            errors.push('Please enter a valid email address');
            highlightField('email');
        }
        
        if (!values.service) {
            errors.push('Please select a service type');
            highlightField('service');
        }
        
        if (!values.budget) {
            errors.push('Please select your project budget range');
            highlightField('budget');
        }
        
        if (!values.message || values.message.length < 10) {
            errors.push('Please provide a detailed project description (at least 10 characters)');
            highlightField('message');
        }
        
        if (errors.length > 0) {
            showErrorMessages(errors);
            return false;
        }
        
        return true;
    }

    function highlightField(fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            field.style.borderColor = 'var(--color-error)';
            field.style.boxShadow = '0 0 0 2px rgba(var(--color-error-rgb), 0.2)';
        }
    }
    
    function showErrorMessages(errors) {
        const errorContainer = document.createElement('div');
        errorContainer.className = 'form-error';
        errorContainer.style.cssText = `
            background: rgba(var(--color-error-rgb), 0.1);
            border: 1px solid rgba(var(--color-error-rgb), 0.3);
            color: var(--color-error);
            padding: 16px;
            border-radius: 8px;
            margin-bottom: 16px;
            font-size: 14px;
            font-weight: 500;
        `;
        
        const errorTitle = document.createElement('div');
        errorTitle.textContent = 'Please fix the following errors:';
        errorTitle.style.cssText = `
            font-weight: 600;
            margin-bottom: 8px;
        `;
        
        const errorList = document.createElement('ul');
        errorList.style.cssText = `
            margin: 0;
            padding-left: 20px;
        `;
        
        errors.forEach(error => {
            const errorItem = document.createElement('li');
            errorItem.textContent = error;
            errorItem.style.marginBottom = '4px';
            errorList.appendChild(errorItem);
        });
        
        errorContainer.appendChild(errorTitle);
        errorContainer.appendChild(errorList);
        contactForm.insertBefore(errorContainer, contactForm.firstChild);
        
        setTimeout(() => {
            errorContainer.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center'
            });
        }, 100);
    }
    
    function showSuccessMessage() {
        const successContainer = document.createElement('div');
        successContainer.className = 'form-success';
        successContainer.style.cssText = `
            background: rgba(var(--color-success-rgb), 0.1);
            border: 1px solid rgba(var(--color-success-rgb), 0.3);
            color: var(--color-success);
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 16px;
            text-align: center;
            font-size: 14px;
            font-weight: 500;
        `;
        
        successContainer.innerHTML = `
            <div style="font-size: 18px; margin-bottom: 8px;">✅ Message Sent Successfully!</div>
            <div style="font-size: 14px; opacity: 0.9;">
                Thank you for reaching out! I'll review your project details and get back to you within 2-4 hours. 
                For urgent queries, feel free to WhatsApp me directly!
            </div>
        `;
        
        contactForm.insertBefore(successContainer, contactForm.firstChild);
        
        setTimeout(() => {
            if (successContainer.parentNode) {
                successContainer.style.transition = 'opacity 0.5s ease';
                successContainer.style.opacity = '0';
                setTimeout(() => successContainer.remove(), 500);
            }
        }, 8000);
        
        setTimeout(() => {
            successContainer.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }, 100);
    }

    // Scroll Animations
    function animateOnScroll() {
        const cards = document.querySelectorAll('.service-card, .benefit-card, .testimonial-card');
        
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const cardVisible = cardTop < window.innerHeight - 100;
            
            if (cardVisible) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    }

    // Initialize card animations
    const cards = document.querySelectorAll('.service-card, .benefit-card, .testimonial-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Form field enhancements
    const formInputs = document.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.style.borderColor = '';
            this.style.boxShadow = '';
            
            const errorContainer = document.querySelector('.form-error');
            if (errorContainer && errorContainer.style.opacity !== '0') {
                errorContainer.style.transition = 'opacity 0.3s ease';
                errorContainer.style.opacity = '0.5';
            }
        });
    });

    // Hero Animation
    function initHeroAnimation() {
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-stats, .hero-skills, .hero-cta');
        
        heroElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 200);
        });
    }

    // Event Listeners
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        animateOnScroll();
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && navMenu) {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
            }
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
            }
        }
    });

    // Initialize
    handleNavbarScroll();
    animateOnScroll();
    initHeroAnimation();
    initCursorShower();
}

// Cleanup function for when page is unloaded
window.addEventListener('beforeunload', function() {
    // Clean up Three.js resources
    Object.values(scenes).forEach(scene => {
        if (scene.renderer) {
            scene.renderer.dispose();
        }
    });
});