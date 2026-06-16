// Base de datos de componentes para el explorador
const componentsData = {
    motherboard: {
        title: "Motherboard Pro Connect",
        image: "motherboard.png", 
        description: "Placa base de grado industrial con VRM reforzado. Soporte nativo para DDR5, disipadores integrados de aluminio y pistas optimizadas para máxima estabilidad.",
        linkInfo: "#info-motherboard",
        linkBuy: "#comprar-motherboard"
    },
    gpu: {
        title: "GPU Serie Infinity",
        image: "GPU.png", 
        description: "Tarjeta gráfica ensamblada localmente con sistema de triple ventilador axial, backplate metálico y refrigeración líquida pasiva. Rendimiento extremo asegurado.",
        linkInfo: "#info-gpu",
        linkBuy: "#comprar-gpu"
    },
    ram: {
        title: "Memoria Argen-RAM DDR5",
        // En el panel seguimos mostrando la imagen frontal detallada (ram.png)
        // aunque en el gabinete usemos la de perfil (ram-perfil.png)
        image: "ram.png", 
        description: "Módulos de alta frecuencia y baja latencia. Equipados con iluminación RGB sincronizable y disipador térmico diseñado en Vicente López para evitar throttling.",
        linkInfo: "#info-ram",
        linkBuy: "#comprar-ram"
    }
};

// Capturamos los elementos del DOM
const hotspots = document.querySelectorAll('.hotspot');
const dynamicPanel = document.getElementById('dynamic-panel');

// Función para actualizar el panel
function updatePanel(componentKey) {
    const data = componentsData[componentKey];
    
    // Inyectamos el nuevo HTML dentro del panel derecho
    dynamicPanel.innerHTML = `
        <div class="dynamic-detail">
            <img src="${data.image}" alt="${data.title}">
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <div class="panel-buttons">
                <a href="${data.linkInfo}" class="btn-secondary">Más información</a>
                <a href="${data.linkBuy}" class="btn-primary">Comprar</a>
            </div>
        </div>
    `;
}

// Agregamos el evento a cada componente en el gabinete
hotspots.forEach(spot => {
    spot.addEventListener('mouseenter', () => {
        // Obtenemos qué componente es
        const componentKey = spot.getAttribute('data-component');
        updatePanel(componentKey);
        
        // Efecto visual: desmarcamos los demás y marcamos el actual
        hotspots.forEach(s => s.classList.remove('active'));
        spot.classList.add('active');
    });
});