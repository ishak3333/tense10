// 3D Tense Visualizer
class Tense3DVisualizer {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.cube = null;
        this.isRotating = true;
        this.rotationSpeed = 0.005;
        this.zoomLevel = 5;
        
        this.init();
    }
    
    init() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xf5f7ff);
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        this.camera.position.z = this.zoomLevel;
        
        // Create renderer
        const container = document.getElementById('tense3d');
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(this.renderer.domElement);
        
        // Add lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        this.scene.add(directionalLight);
        
        // Create tense cube
        this.createTenseCube();
        
        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start animation
        this.animate();
    }
    
    createTenseCube() {
        const geometry = new THREE.BoxGeometry(2, 2, 2);
        
        // Create materials for each face
        const materials = [
            new THREE.MeshPhongMaterial({ color: 0x4361ee }), // Present Simple - Right
            new THREE.MeshPhongMaterial({ color: 0x4895ef }), // Present Continuous - Left
            new THREE.MeshPhongMaterial({ color: 0x4cc9f0 }), // Present Perfect - Top
            new THREE.MeshPhongMaterial({ color: 0x06d6a0 }), // Present Perfect Continuous - Bottom
            new THREE.MeshPhongMaterial({ color: 0xf72585 }), // Past Simple - Front
            new THREE.MeshPhongMaterial({ color: 0xb5179e })  // Past Continuous - Back
        ];
        
        this.cube = new THREE.Mesh(geometry, materials);
        this.scene.add(this.cube);
        
        // Add tense labels
        this.addLabels();
    }
    
    addLabels() {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 256;
        canvas.height = 256;
        
        // Create texture for Present Simple
        context.fillStyle = '#4361ee';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = 'white';
        context.font = '40px Arial';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText('Present', canvas.width/2, canvas.height/2 - 20);
        context.fillText('Simple', canvas.width/2, canvas.height/2 + 20);
        
        const presentSimpleTexture = new THREE.CanvasTexture(canvas);
        
        // Clear canvas for next texture
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = '#4895ef';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = 'white';
        context.fillText('Present', canvas.width/2, canvas.height/2 - 20);
        context.fillText('Cont.', canvas.width/2, canvas.height/2 + 20);
        
        const presentContTexture = new THREE.CanvasTexture(canvas);
        
        // Update cube materials with textures
        this.cube.material[0].map = presentSimpleTexture;
        this.cube.material[0].needsUpdate = true;
        this.cube.material[1].map = presentContTexture;
        this.cube.material[1].needsUpdate = true;
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        if (this.isRotating && this.cube) {
            this.cube.rotation.x += this.rotationSpeed;
            this.cube.rotation.y += this.rotationSpeed * 1.5;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    onWindowResize() {
        const container = document.getElementById('tense3d');
        this.camera.aspect = container.clientWidth / container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(container.clientWidth, container.clientHeight);
    }
    
    toggleRotation() {
        this.isRotating = !this.isRotating;
    }
    
    zoomIn() {
        if (this.zoomLevel > 3) {
            this.zoomLevel -= 0.5;
            this.camera.position.z = this.zoomLevel;
        }
    }
    
    zoomOut() {
        if (this.zoomLevel < 10) {
            this.zoomLevel += 0.5;
            this.camera.position.z = this.zoomLevel;
        }
    }
    
    setRotationSpeed(speed) {
        this.rotationSpeed = speed;
    }
}

// Initialize 3D visualizer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const visualizer = new Tense3DVisualizer();
    
    // Add control event listeners
    document.getElementById('rotateBtn')?.addEventListener('click', () => {
        visualizer.toggleRotation();
    });
    
    document.getElementById('zoomInBtn')?.addEventListener('click', () => {
        visualizer.zoomIn();
    });
    
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => {
        visualizer.zoomOut();
    });
});