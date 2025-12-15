mapboxgl.accessToken = 'YOUR_MAPBOX_ACCESS_TOKEN_HERE';
const kioskLocation = [-74.0060, 40.7128];
const maxBounds = [
    [-74.2591, 40.4774],
    [-73.7002, 40.9176]
];

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: kioskLocation,
    zoom: 16,
    minZoom: 10,
    maxZoom: 19,
    maxBounds: maxBounds
});

map.addControl(new mapboxgl.NavigationControl(), 'top-right');

let kioskMarker = null;
map.on('load', async () => {
    const el = document.createElement('div');
    el.className = 'kiosk-marker';
    el.style.width = '20px';
    el.style.height = '20px';
    el.style.borderRadius = '50%';
    el.style.backgroundColor = 'gold';
    el.style.border = '3px solid white';
    el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
    el.style.cursor = 'pointer';
    
    kioskMarker = new mapboxgl.Marker({
        element: el,
        anchor: 'center'
    })
    .setLngLat(kioskLocation)
    .addTo(map);
    
    const toiletIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="2" fill="#333" stroke="#fff" stroke-width="1"/><circle cx="9" cy="8" r="1.5" fill="#fff"/><circle cx="15" cy="8" r="1.5" fill="#fff"/><rect x="8" y="11" width="8" height="6" fill="#fff"/></svg>';
    const waterIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#3887be"/></svg>';
    
    function loadImageAsIcon(svgString, iconName) {
        return new Promise((resolve) => {
            const img = new Image();
            const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(svgBlob);
            img.onload = () => {
                map.loadImage(url, (error, image) => {
                    if (error) {
                        console.error('Error loading icon:', error);
                        resolve(false);
                    } else {
                        if (!map.hasImage(iconName)) {
                            map.addImage(iconName, image);
                        }
                        URL.revokeObjectURL(url);
                        resolve(true);
                    }
                });
            };
            img.src = url;
        });
    }
    
    await Promise.all([
        loadImageAsIcon(toiletIconSvg, 'toilet'),
        loadImageAsIcon(waterIconSvg, 'drinking-water')
    ]);
    
    const amenities = {
        type: 'FeatureCollection',
        features: [
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0058, 40.7132] }, properties: { title: 'Restroom', icon: 'toilet', description: 'City Hall Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0062, 40.7125] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'City Hall Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0050, 40.7138] }, properties: { title: 'Restroom', icon: 'toilet', description: 'City Hall Plaza Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0054, 40.7131] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'City Hall Plaza Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0105, 40.7078] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Wall Street Plaza Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0109, 40.7071] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Wall Street Plaza Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0135, 40.7116] }, properties: { title: 'Restroom', icon: 'toilet', description: 'World Trade Center Plaza Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0139, 40.7109] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'World Trade Center Plaza Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0080, 40.7045] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Battery Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0084, 40.7038] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Battery Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9972, 40.7144] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Chinatown Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9976, 40.7137] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Chinatown Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9900, 40.7187] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Lower East Side Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9904, 40.7180] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Lower East Side Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0023, 40.7237] }, properties: { title: 'Restroom', icon: 'toilet', description: 'SoHo Plaza Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0027, 40.7230] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'SoHo Plaza Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0078, 40.7192] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Tribeca Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0082, 40.7185] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Tribeca Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0002, 40.7312] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Greenwich Village Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0006, 40.7305] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Greenwich Village Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9931, 40.7334] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Washington Square Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9935, 40.7327] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Washington Square Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9854, 40.7285] }, properties: { title: 'Restroom', icon: 'toilet', description: 'East Village Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9858, 40.7278] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'East Village Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9966, 40.6983] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Brooklyn Bridge Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9970, 40.6976] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Brooklyn Bridge Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9947, 40.7003] }, properties: { title: 'Restroom', icon: 'toilet', description: 'DUMBO Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9951, 40.6996] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'DUMBO Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9780, 40.7505] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Bryant Park Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9786, 40.7511] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Bryant Park Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9851, 40.7589] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Times Square Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9845, 40.7595] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Times Square Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9857, 40.7484] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Empire State Building Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9863, 40.7490] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Empire State Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9776, 40.7580] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Central Park South Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9782, 40.7586] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Central Park South Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9712, 40.7831] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Lincoln Center Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9718, 40.7837] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Lincoln Center Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9442, 40.8176] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Central Park North Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9448, 40.8182] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Central Park North Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9800, 40.7650] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Midtown West Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9806, 40.7656] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Midtown West Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9700, 40.7600] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Upper West Side Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9706, 40.7606] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Upper West Side Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9600, 40.7700] }, properties: { title: 'Restroom', icon: 'toilet', description: 'Upper Manhattan Restroom' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9606, 40.7706] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Upper Manhattan Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0040, 40.7140] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'City Hall Area Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9990, 40.7150] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Chinatown Water Station' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0010, 40.7240] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'SoHo Water Station' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9920, 40.7340] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Washington Square Water Station' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9840, 40.7290] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'East Village Water Station' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-74.0110, 40.7080] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Financial District Water' } },
            { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.9790, 40.7520] }, properties: { title: 'Water Station', icon: 'drinking-water', description: 'Midtown Water Station' } }
        ]
    };
    
    map.addSource('amenities-data', {
        type: 'geojson',
        data: amenities
    });
    
    map.addLayer({
        id: 'amenities-layer',
        type: 'symbol',
        source: 'amenities-data',
        layout: {
            'icon-image': ['get', 'icon'],
            'icon-size': [
                'interpolate',
                ['linear'],
                ['zoom'],
                10, 0.5,
                14, 1.0,
                16, 1.5,
                18, 2.0
            ]
        }
    });
});

let hands = null;
let video = null;
let camera = null;
let previousGesture = null;

let isLocked = false;
let lockedScreenPos = null;
let lockedFeature = null;
let dwellTimer = null;
let lastCursorPos = { x: null, y: null };
let stillTime = 0;
const DWELL_THRESHOLD = 10;
const DWELL_DURATION = 1000;
let lastPointerGestureTime = 0;
const PINCH_TRANSITION_WINDOW = 500;

let isPanning = false;
let panStartPos = null;
let smoothedHandPos = null;
const PAN_SMOOTHING_FACTOR = 0.3;
const MIN_PAN_THRESHOLD = 3;
let isPrimingPan = false;
let panPrimingTimer = null;
const PAN_PRIME_TIME = 250;
let lastKnownHandPos = null;

let isZooming = false;
let zoomStartY = null;
const ZOOM_THRESHOLD = 30;
let isPrimingZoom = false;
let zoomPrimingTimer = null;
const ZOOM_PRIME_TIME = 250;

let currentDestination = null;
let isQrVisible = false;
let qrCodeInstance = null;

let lastGestureTime = Date.now();
let resetTimer = null;
const RESET_TIMEOUT = 30000;

function resetInactivityTimer() {
    if (resetTimer) {
        clearTimeout(resetTimer);
        resetTimer = null;
    }
    lastGestureTime = Date.now();
    resetTimer = setTimeout(() => {
        resetToKiosk();
    }, RESET_TIMEOUT);
}

let recognition = null;
let voiceSelectedFeature = null;
let isVoiceActive = false;
let evaluationData = {
    sessionId: Date.now().toString(),
    startTime: Date.now(),
    endTime: null,
    interactions: [],
    gestures: [],
    voiceCommands: [],
    selections: [],
    routes: [],
    errors: [],
    performance: {
        gestureResponseTimes: [],
        voiceResponseTimes: [],
        routeFetchTimes: [],
        dwellToLockTimes: []
    },
    metrics: {
        totalGestures: 0,
        totalVoiceCommands: 0,
        totalSelections: 0,
        totalRoutes: 0,
        totalErrors: 0,
        gestureTypes: {},
        voiceCommandTypes: {},
        averageDwellTime: 0,
        averageGestureResponseTime: 0,
        averageVoiceResponseTime: 0
    }
};

let isEvaluationActive = true; // Toggle evaluation on/off
let currentTaskStartTime = null;
let currentInteractionStartTime = null;

function initializeVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        console.warn('Speech recognition not supported in this browser');
        const voiceText = document.getElementById('voice-text');
        if (voiceText) {
            voiceText.textContent = 'Not Supported';
            voiceText.style.color = '#9E9E9E';
        }
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onresult = (event) => {
        const lastResult = event.results[event.results.length - 1];
        const transcript = lastResult[0].transcript.trim();
        const voiceText = document.getElementById('voice-text');
        if (voiceText) {
            voiceText.textContent = transcript;
        }
        logVoiceCommand(transcript);
        processVoiceCommand(transcript);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        const voiceText = document.getElementById('voice-text');
        if (voiceText) {
            if (event.error === 'no-speech') {
                voiceText.textContent = 'No Speech';
            } else if (event.error === 'not-allowed') {
                voiceText.textContent = 'Not Allowed';
                voiceText.style.color = '#F44336';
            } else {
                voiceText.textContent = 'Error';
            }
        }
    };
    
    recognition.onend = () => {
        if (isVoiceActive) {
            try {
                recognition.start();
            } catch (e) {
                console.log('Recognition already started or error:', e);
            }
        }
    };
    
    try {
        recognition.start();
        isVoiceActive = true;
    } catch (e) {
        console.error('Error starting voice recognition:', e);
    }
}

function getVisibleFeatures() {
    const bounds = map.getBounds();
    const visibleFeatures = [];
    
    const amenitiesSource = map.getSource('amenities-data');
    if (amenitiesSource && amenitiesSource._data) {
        amenitiesSource._data.features.forEach(feature => {
            const [lng, lat] = feature.geometry.coordinates;
            if (bounds.contains([lng, lat])) {
                visibleFeatures.push({
                    ...feature,
                    source: 'amenities',
                    searchableName: (feature.properties.title || '').toLowerCase(),
                    fullName: feature.properties.title || ''
                });
            }
        });
    }
    
    try {
        const allLayers = map.getStyle().layers;
        const symbolLayers = allLayers.filter(l => l.type === 'symbol').map(l => l.id);
        
        let mapLabels = map.queryRenderedFeatures(undefined, {
            layers: []
        });
        
        if (symbolLayers.length > 0) {
            const symbolFeatures = map.queryRenderedFeatures(undefined, {
                layers: symbolLayers
            });
            
            const featureMap = new Map();
            [...mapLabels, ...symbolFeatures].forEach(f => {
                const coords = f.geometry?.coordinates ? JSON.stringify(f.geometry.coordinates) : '';
                const key = `${f.layer.id}_${coords}`;
                if (!featureMap.has(key)) {
                    featureMap.set(key, f);
                }
            });
            mapLabels = Array.from(featureMap.values());
        }
        
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const gridSize = 10;
        const stepX = viewportWidth / gridSize;
        const stepY = viewportHeight / gridSize;
        const gridFeatures = new Map();
        
        for (let x = stepX / 2; x < viewportWidth; x += stepX) {
            for (let y = stepY / 2; y < viewportHeight; y += stepY) {
                try {
                    const pointFeatures = map.queryRenderedFeatures([x, y], {
                        layers: symbolLayers.length > 0 ? symbolLayers : []
                    });
                    pointFeatures.forEach(f => {
                        const coords = f.geometry?.coordinates ? JSON.stringify(f.geometry.coordinates) : '';
                        const key = `${f.layer.id}_${coords}`;
                        if (!gridFeatures.has(key) && !featureMap.has(key)) {
                            gridFeatures.set(key, f);
                        }
                    });
                } catch (e) {}
            }
        }
        
        if (gridFeatures.size > 0) {
            mapLabels = [...mapLabels, ...Array.from(gridFeatures.values())];
        }
        
        const seenNames = new Set();
        const skipWords = new Set(['the', 'and', 'of', 'to', 'a', 'in', 'is', 'it', 'you', 'that', 'he', 'was', 'for', 'on', 'are', 'as', 'with', 'his', 'they', 'i', 'at', 'be', 'this', 'have', 'from', 'or', 'one', 'had', 'by', 'word', 'but', 'not', 'what', 'all', 'were', 'we', 'when', 'your', 'can', 'said', 'st', 'ave', 'blvd', 'rd', 'dr', 'ln', 'ct', 'pl', 'way', 'pkwy']);
        
        mapLabels.forEach(feature => {
            try {
                const layer = map.getLayer(feature.layer.id);
                if (layer && layer.type === 'symbol') {
                    const props = feature.properties || {};
                    let name = '';
                    
                    const nameProps = [
                        'name', 'text', 'name_en', 'name_local', 'place_name', 
                        'address', 'title', 'label', 'name_en_US', 'name_short', 
                        'name_long', 'name_alt', 'name_en-US', 'name:en'
                    ];
                    
                    for (const prop of nameProps) {
                        if (props[prop] && typeof props[prop] === 'string' && props[prop].trim()) {
                            name = props[prop].trim();
                            break;
                        }
                    }
                    
                    if (!name) {
                        for (const [key, value] of Object.entries(props)) {
                            if (typeof value === 'string' && 
                                value.length > 2 && 
                                value.length < 100 &&
                                /^[A-Za-z0-9\s\-'.,()]+$/.test(value) &&
                                !skipWords.has(value.toLowerCase())) {
                                name = value.trim();
                                break;
                            }
                        }
                    }
                    
                    if (name && 
                        name.length > 2 && 
                        name.length < 100 && 
                        !seenNames.has(name.toLowerCase()) &&
                        !skipWords.has(name.toLowerCase())) {
                        
                        seenNames.add(name.toLowerCase());
                        
                        let coordinates = null;
                        if (feature.geometry && feature.geometry.coordinates) {
                            if (Array.isArray(feature.geometry.coordinates[0]) && typeof feature.geometry.coordinates[0][0] === 'number') {
                                coordinates = feature.geometry.coordinates[0];
                            } else if (feature.geometry.coordinates.length >= 2) {
                                coordinates = feature.geometry.coordinates;
                            }
                        }
                        
                        if (!coordinates && feature.geometry) {
                            coordinates = feature.geometry.coordinates;
                        }
                        
                        visibleFeatures.push({
                            ...feature,
                            source: 'map',
                            searchableName: name.toLowerCase(),
                            fullName: name,
                            geometry: coordinates ? {
                                type: 'Point',
                                coordinates: coordinates
                            } : feature.geometry
                        });
                    }
                }
            } catch (e) {}
        });
        
    } catch (error) {
        console.error('Error querying map features:', error);
    }
    
    return visibleFeatures;
}

function findFeatureByName(spokenName, visibleFeatures) {
    let searchName = spokenName.replace(/^(go to|goto)\s+/i, '').trim();
    
    let match = visibleFeatures.find(f => 
        f.searchableName === searchName
    );
    
    if (match) return match;
    
    match = visibleFeatures.find(f => 
        f.searchableName.includes(searchName) || 
        searchName.includes(f.searchableName)
    );
    
    if (match) return match;
    
    const searchWords = searchName.split(/\s+/);
    let bestMatch = null;
    let bestScore = 0;
    
    visibleFeatures.forEach(feature => {
        const featureWords = feature.searchableName.split(/\s+/);
        let score = 0;
        
        searchWords.forEach(word => {
            if (featureWords.some(fw => fw.includes(word) || word.includes(fw))) {
                score++;
            }
        });
        
        if (score > bestScore && score > 0) {
            bestScore = score;
            bestMatch = feature;
        }
    });
    
    return bestMatch;
}

async function processVoiceCommand(transcript) {
    try {
        const lowerTranscript = transcript.toLowerCase().trim();
        resetInactivityTimer();
    
    if (lowerTranscript.match(/\bgo\s+to\s+/)) {
        const placeName = lowerTranscript.replace(/^.*go\s+to\s+/, '').trim().replace(/[.,!?]$/, '');
        
        if (!map || typeof map.getBounds !== 'function') {
            console.error('Map not initialized for go to command');
            return;
        }
        
        const visibleFeatures = getVisibleFeatures();
        let feature = findFeatureByName(placeName, visibleFeatures);
        
        if (!feature) {
            try {
                const nycBbox = `${maxBounds[0][0]},${maxBounds[0][1]},${maxBounds[1][0]},${maxBounds[1][1]}`;
                const mapCenter = map.getCenter();
                
                const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(placeName)}.json?bbox=${nycBbox}&proximity=${mapCenter.lng},${mapCenter.lat}&types=poi,place,address&limit=5&access_token=${mapboxgl.accessToken}`;
                const response = await fetch(geocodeUrl);
                const data = await response.json();
                
                if (data.features && data.features.length > 0) {
                    const geocodeFeature = data.features[0];
                    const [lng, lat] = geocodeFeature.geometry.coordinates;
                    
                    const nycBounds = new mapboxgl.LngLatBounds(maxBounds[0], maxBounds[1]);
                    if (nycBounds.contains([lng, lat])) {
                        feature = {
                            geometry: {
                                type: 'Point',
                                coordinates: [lng, lat]
                            },
                            properties: {
                                name: geocodeFeature.text || geocodeFeature.place_name || placeName,
                                title: geocodeFeature.text || geocodeFeature.place_name || placeName
                            },
                            source: 'geocoding',
                            searchableName: (geocodeFeature.text || geocodeFeature.place_name || placeName).toLowerCase(),
                            fullName: geocodeFeature.text || geocodeFeature.place_name || placeName
                        };
                        console.log('Found via geocoding:', feature.fullName, 'at', [lng, lat]);
                    }
                }
            } catch (error) {
                console.error('Geocoding error:', error);
            }
        }
        
        if (feature) {
            voiceSelectedFeature = feature;
            
            let lng, lat;
            if (feature.geometry && feature.geometry.coordinates) {
                if (Array.isArray(feature.geometry.coordinates[0])) {
                    [lng, lat] = feature.geometry.coordinates[0];
                } else {
                    [lng, lat] = feature.geometry.coordinates;
                }
            } else if (feature.geometry && feature.geometry.type === 'Point' && feature.geometry.coordinates) {
                [lng, lat] = feature.geometry.coordinates;
            } else {
                console.warn('Feature found but no coordinates:', feature);
                try {
                    const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(feature.fullName || placeName)}.json?bbox=${maxBounds[0][0]},${maxBounds[0][1]},${maxBounds[1][0]},${maxBounds[1][1]}&limit=1&access_token=${mapboxgl.accessToken}`;
                    const response = await fetch(geocodeUrl);
                    const data = await response.json();
                    if (data.features && data.features.length > 0) {
                        [lng, lat] = data.features[0].geometry.coordinates;
                    } else {
                        console.error('Could not get coordinates for feature:', feature);
                        return;
                    }
                } catch (error) {
                    console.error('Error getting coordinates:', error);
                    return;
                }
            }
            
            logSelection(feature, 'voice');
            isLocked = true;
            lockedFeature = feature;
            
            const point = map.project([lng, lat]);
            lockedScreenPos = { x: point.x, y: point.y };
            
            fetchPlaceDetails(lng, lat);
            
            const handCursor = document.getElementById('hand-cursor');
            if (handCursor) {
                handCursor.style.left = point.x + 'px';
                handCursor.style.top = point.y + 'px';
                handCursor.style.display = 'block';
                handCursor.classList.add('locked');
            }
            
            map.flyTo({
                center: [lng, lat],
                zoom: Math.max(map.getZoom(), 16),
                duration: 1500
            });
        } else {
            logError('voice_selection', `Place not found: ${placeName}`);
            const voiceText = document.getElementById('voice-text');
            if (voiceText) {
                voiceText.textContent = 'Not Found: ' + placeName;
                voiceText.style.color = '#F44336';
                setTimeout(() => {
                    voiceText.style.color = '#FF9800';
                }, 2000);
            }
        }
        return;
    }
    
    if (lowerTranscript.match(/\b(get|show)\s+route\b/)) {
        if (voiceSelectedFeature || lockedFeature) {
            const feature = voiceSelectedFeature || lockedFeature;
            
            let lng, lat;
            if (feature.geometry && feature.geometry.coordinates) {
                if (Array.isArray(feature.geometry.coordinates[0]) && typeof feature.geometry.coordinates[0][0] === 'number') {
                    [lng, lat] = feature.geometry.coordinates[0];
                } else {
                    [lng, lat] = feature.geometry.coordinates;
                }
            } else {
                console.error('Feature has no coordinates:', feature);
                logError('voice_route', 'Selected feature has no coordinates');
                return;
            }
            
            currentDestination = [lng, lat];
            fetchAndDisplayRoute(
                kioskLocation[0], kioskLocation[1],
                lng, lat
            ).then(() => {
                setTimeout(() => {
                    if (map && typeof map.fitBounds === 'function') {
                        const bounds = new mapboxgl.LngLatBounds()
                            .extend(kioskLocation)
                            .extend([lng, lat]);
                        
                        map.fitBounds(bounds, {
                            padding: { top: 150, bottom: 150, left: 150, right: 150 },
                            duration: 1500,
                            maxZoom: 18
                        });
                    }
                }, 200);
            }).catch(error => {
                console.error('Error fetching route:', error);
            });
        } else {
            logError('voice_route', 'No place selected for route');
        }
        return;
    }
    
    if (lowerTranscript.match(/\b(get|show)\s+qr\b/)) {
        if (currentDestination) {
            const qrOverlay = document.getElementById('qr-overlay');
            const qrCodeDiv = document.getElementById('qrcode');
            
            if (qrOverlay && qrCodeDiv) {
                qrCodeDiv.innerHTML = '';
                
                const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${kioskLocation[1]},${kioskLocation[0]}&destination=${currentDestination[1]},${currentDestination[0]}&travelmode=walking`;
                
                if (typeof QRCode !== 'undefined') {
                    qrCodeInstance = new QRCode(qrCodeDiv, {
                        text: googleMapsUrl,
                        width: 150,
                        height: 150
                    });
                    
                    qrOverlay.style.display = 'block';
                    isQrVisible = true;
                }
            }
        } else {
            logError('voice_qr', 'No route available for QR code');
        }
        return;
    }
    
    if (lowerTranscript.match(/\bzoom\s+in\b/)) {
        if (map && typeof map.zoomIn === 'function') {
            map.zoomIn({ animate: true, duration: 500 });
        }
        return;
    }
    
    if (lowerTranscript.match(/\bzoom\s+out\b/)) {
        if (map && typeof map.zoomOut === 'function') {
            map.zoomOut({ animate: true, duration: 500 });
        }
        return;
    }
    
    if (lowerTranscript.match(/\bpan\s+right\b/)) {
        if (map && typeof map.getCenter === 'function') {
            const currentCenter = map.getCenter();
            const currentZoom = map.getZoom();
            const panDistance = 0.01 * Math.pow(2, 19 - currentZoom);
            map.panTo([currentCenter.lng + panDistance, currentCenter.lat], { duration: 500 });
        }
        return;
    }
    
    if (lowerTranscript.match(/\bpan\s+left\b/)) {
        if (map && typeof map.getCenter === 'function') {
            const currentCenter = map.getCenter();
            const currentZoom = map.getZoom();
            const panDistance = 0.01 * Math.pow(2, 19 - currentZoom);
            map.panTo([currentCenter.lng - panDistance, currentCenter.lat], { duration: 500 });
        }
        return;
    }
    
    if (lowerTranscript.match(/\bpan\s+up\b/)) {
        if (map && typeof map.getCenter === 'function') {
            const currentCenter = map.getCenter();
            const currentZoom = map.getZoom();
            const panDistance = 0.01 * Math.pow(2, 19 - currentZoom);
            map.panTo([currentCenter.lng, currentCenter.lat + panDistance], { duration: 500 });
        }
        return;
    }
    
    if (lowerTranscript.match(/\bpan\s+down\b/)) {
        if (map && typeof map.getCenter === 'function') {
            const currentCenter = map.getCenter();
            const currentZoom = map.getZoom();
            const panDistance = 0.01 * Math.pow(2, 19 - currentZoom);
            map.panTo([currentCenter.lng, currentCenter.lat - panDistance], { duration: 500 });
        }
        return;
    }
    
    if (lowerTranscript.match(/\b(reset|go\s+home)\b/)) {
        resetToKiosk();
        voiceSelectedFeature = null;
        return;
    }
    
    if (lowerTranscript.match(/\b(close|hide)\s+qr\b/)) {
        const qrOverlay = document.getElementById('qr-overlay');
        const qrCodeDiv = document.getElementById('qrcode');
        
        if (qrOverlay) {
            qrOverlay.style.display = 'none';
        }
        if (qrCodeDiv) {
            qrCodeDiv.innerHTML = '';
        }
        isQrVisible = false;
        qrCodeInstance = null;
        return;
    }
    } catch (error) {
        console.error('Error processing voice command:', error);
        console.error('Transcript was:', transcript);
    }
}

function initializeHands() {
    if (typeof Hands === 'undefined') {
        throw new Error('MediaPipe Hands library not loaded. Please check the script tags in index.html');
    }
    
    hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}`;
        }
    });
    
    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });
    
    hands.onResults(onHandsResults);
    
    console.log('MediaPipe Hands initialized successfully');
}

function resetLock() {
    isLocked = false;
    lockedScreenPos = null;
    lockedFeature = null;
    stillTime = 0;
    lastCursorPos = { x: null, y: null };
    
    if (dwellTimer) {
        clearTimeout(dwellTimer);
        dwellTimer = null;
    }
    
    const handCursor = document.getElementById('hand-cursor');
    if (handCursor) {
        handCursor.classList.remove('locked');
    }
}

function resetPointerState() {
    resetLock();
}

function resetPanState() {
    isPanning = false;
    panStartPos = null;
    smoothedHandPos = null;
    
    if (isPrimingPan) {
        clearTimeout(panPrimingTimer);
        isPrimingPan = false;
        panPrimingTimer = null;
    }
}

function resetZoomState() {
    isZooming = false;
    zoomStartY = null;
    
    if (isPrimingZoom) {
        clearTimeout(zoomPrimingTimer);
        isPrimingZoom = false;
        zoomPrimingTimer = null;
    }
}

async function fetchAndDisplayRoute(startLng, startLat, endLng, endLat) {
    const routeStartTime = Date.now();
    try {
        if (!map.loaded()) {
            await new Promise((resolve) => {
                map.once('load', resolve);
            });
        }
        
        const url = `https://api.mapbox.com/directions/v5/mapbox/walking/${startLng},${startLat};${endLng},${endLat}?geometries=geojson&access_token=${mapboxgl.accessToken}`;
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
        }
        
        const data = await response.json();
        
        if (data.routes && data.routes.length > 0) {
            const route = data.routes[0];
            const routeGeometry = route.geometry;
            
            if (!routeGeometry || !routeGeometry.coordinates || routeGeometry.coordinates.length < 2) {
                throw new Error('Invalid route geometry received from API');
            }
            
            if (map.getLayer('route')) {
                map.removeLayer('route');
            }
            if (map.getSource('route')) {
                map.removeSource('route');
            }
            
            const routeFeatureCollection = {
                type: 'FeatureCollection',
                features: [{
                    type: 'Feature',
                    properties: {
                        distance: route.distance,
                        duration: route.duration
                    },
                    geometry: routeGeometry
                }]
            };
            
            try {
                map.addSource('route', {
                    type: 'geojson',
                    data: routeFeatureCollection
                });
            } catch (sourceError) {
                throw sourceError;
            }
            
            await new Promise(resolve => setTimeout(resolve, 100));
            
            const layers = map.getStyle().layers;
            let beforeLayerId = null;
            
            for (const layer of layers) {
                if (layer.type === 'symbol' && layer.id && layer.id.includes('road')) {
                    beforeLayerId = layer.id;
                    break;
                }
            }
            
            if (!beforeLayerId) {
                for (const layer of layers) {
                    if (layer.type === 'symbol') {
                        beforeLayerId = layer.id;
                        break;
                    }
                }
            }
            
            const layerConfig = {
                id: 'route',
                type: 'line',
                source: 'route',
                layout: {
                    'line-join': 'round',
                    'line-cap': 'round'
                },
                paint: {
                    'line-color': '#3887be',
                    'line-width': 8,
                    'line-opacity': 1.0
                }
            };
            
            try {
                if (beforeLayerId) {
                    map.addLayer(layerConfig, beforeLayerId);
                } else {
                    map.addLayer(layerConfig);
                }
            } catch (layerError) {
                throw layerError;
            }
            
            const addedLayer = map.getLayer('route');
            if (!addedLayer) {
                throw new Error('Route layer was not added to map');
            }
            
            map.triggerRepaint();
            
            const routeDuration = Date.now() - routeStartTime;
            logRoute([startLng, startLat], [endLng, endLat], routeDuration);
            
            return true;
        } else {
            throw new Error('No route found in API response');
        }
    } catch (error) {
        logError('route_fetch', error.message || error.toString());
        throw error;
    }
}

async function fetchPlaceDetails(longitude, latitude) {
    try {
        const display = document.getElementById('place-name-display');
        if (!display) return;
        
        if (lockedFeature && lockedFeature.layer && lockedFeature.layer.id === 'amenities-layer') {
            const title = lockedFeature.properties?.title || '';
            const description = lockedFeature.properties?.description || '';
            
            const detailsHTML = `
                <strong style="font-size: 1.1em; margin-bottom: 5px; display: block;">${title}</strong>
                ${description ? description : ''}
            `;
            
            display.innerHTML = detailsHTML;
            display.style.display = 'block';
            
            setTimeout(() => {
                display.style.display = 'none';
            }, 5000);
            return;
        }
        
        let labelName = '';
        if (lockedFeature) {
            labelName = lockedFeature.properties?.name || 
                       lockedFeature.properties?.text || 
                       lockedFeature.properties?.name_en || 
                       lockedFeature.properties?.name_local ||
                       '';
        }
        
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?types=poi,address,place&access_token=${mapboxgl.accessToken}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.features && data.features.length > 0) {
            const feature = data.features[0];
            const name = labelName || feature.text || '';
            const address = feature.properties?.address || '';
            const city = feature.context?.find(c => c.id?.startsWith('locality'))?.text || '';
            const region = feature.context?.find(c => c.id?.startsWith('region'))?.text || '';
            const country = feature.context?.find(c => c.id?.startsWith('country'))?.text || '';
            
            const detailsHTML = `
                <strong style="font-size: 1.1em; margin-bottom: 5px; display: block;">${name}</strong>
                ${address ? address + '<br>' : ''}
                ${city || region ? `${city}${city && region ? ', ' : ''}${region}<br>` : ''}
                ${country}
            `;
            
            display.innerHTML = detailsHTML;
            display.style.display = 'block';
            
            setTimeout(() => {
                display.style.display = 'none';
            }, 5000);
        } else if (labelName) {
            const detailsHTML = `<strong style="font-size: 1.1em; margin-bottom: 5px; display: block;">${labelName}</strong>`;
            display.innerHTML = detailsHTML;
            display.style.display = 'block';
            
            setTimeout(() => {
                display.style.display = 'none';
            }, 5000);
        }
    } catch (error) {
        console.error('Error fetching place details:', error);
    }
}

function checkAndLockPosition(screenX, screenY, handCursor) {
    const point = new mapboxgl.Point(screenX, screenY);
    const features = map.queryRenderedFeatures(point);
    
    let symbolFeature = null;
    if (features && features.length > 0) {
        symbolFeature = features.find(feature => {
            const layer = map.getLayer(feature.layer.id);
            return layer && layer.type === 'symbol';
        });
    }
    
    if (symbolFeature) {
        isLocked = true;
        lockedScreenPos = { x: screenX, y: screenY };
        lockedFeature = symbolFeature;
        
        logSelection(symbolFeature, 'gesture');
        
        if (stillTime > 0) {
            const dwellTime = Date.now() - stillTime;
            logDwellToLock(dwellTime);
        }
        
        if (handCursor) {
            handCursor.classList.add('locked');
        }
    } else {
        stillTime = 0;
        if (dwellTimer) {
            clearTimeout(dwellTimer);
            dwellTimer = null;
        }
    }
}

function resetToKiosk() {
    map.flyTo({
        center: kioskLocation,
        zoom: 16,
        duration: 1500
    });
    
    if (map.getLayer('route')) {
        map.removeLayer('route');
    }
    if (map.getSource('route')) {
        map.removeSource('route');
    }
    
    currentDestination = null;
    voiceSelectedFeature = null;
    
    if (isQrVisible) {
        const qrOverlay = document.getElementById('qr-overlay');
        const qrCodeDiv = document.getElementById('qrcode');
        if (qrOverlay) {
            qrOverlay.style.display = 'none';
        }
        if (qrCodeDiv) {
            qrCodeDiv.innerHTML = '';
        }
        qrCodeInstance = null;
        isQrVisible = false;
    }
    
    resetLock();
    resetPanState();
    resetZoomState();
}

function onHandsResults(results) {
    const gestureText = document.getElementById('gesture-text');
    const handCursor = document.getElementById('hand-cursor');
    
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        lastGestureTime = Date.now();
        
        if (resetTimer) {
            clearTimeout(resetTimer);
            resetTimer = null;
        }
        
        resetTimer = setTimeout(() => {
            resetToKiosk();
        }, RESET_TIMEOUT);
        
        const landmarks = results.multiHandLandmarks[0];
        const gesture = detectGesture(landmarks);
        
        if (gesture !== previousGesture) {
            logGesture(gesture);
        }
        
        const timeSincePointer = Date.now() - lastPointerGestureTime;
        const isRecentPointerTransition = timeSincePointer < PINCH_TRANSITION_WINDOW;
        const canConfirmPinch = isLocked && (
            gesture === 'pinch' || 
            (previousGesture === 'pointer' && gesture === 'pinch') ||
            (isRecentPointerTransition && gesture === 'pinch')
        );
        
        if (canConfirmPinch && lockedScreenPos) {
            const point = new mapboxgl.Point(lockedScreenPos.x, lockedScreenPos.y);
            const lngLat = map.unproject(point);
            const targetZoom = map.getZoom() + 3;
            const destinationLng = lngLat.lng;
            const destinationLat = lngLat.lat;
            
            currentDestination = [destinationLng, destinationLat];
            
            if (isQrVisible) {
                const qrCodeDiv = document.getElementById('qrcode');
                if (qrCodeDiv) {
                    qrCodeDiv.innerHTML = '';
                }
                qrCodeInstance = null;
                isQrVisible = false;
                const qrOverlay = document.getElementById('qr-overlay');
                if (qrOverlay) {
                    qrOverlay.style.display = 'none';
                }
            }
            
            fetchPlaceDetails(destinationLng, destinationLat);
            
            fetchAndDisplayRoute(
                kioskLocation[0],
                kioskLocation[1],
                destinationLng,
                destinationLat
            ).then(() => {
                setTimeout(() => {
                    const routeSource = map.getSource('route');
                    if (routeSource && routeSource._data) {
                        const routeData = routeSource._data;
                        const bounds = new mapboxgl.LngLatBounds();
            
                        if (routeData.type === 'FeatureCollection' && routeData.features) {
                            routeData.features.forEach(feature => {
                                if (feature.geometry && feature.geometry.coordinates) {
                                    feature.geometry.coordinates.forEach(coord => {
                                        bounds.extend(coord);
                                    });
                                }
                            });
                        } else if (routeData.type === 'Feature' && routeData.geometry && routeData.geometry.coordinates) {
                            routeData.geometry.coordinates.forEach(coord => {
                                bounds.extend(coord);
                            });
                        }
                        
                        bounds.extend(kioskLocation);
                        bounds.extend([destinationLng, destinationLat]);
                        
                        map.fitBounds(bounds, {
                            padding: { top: 150, bottom: 150, left: 150, right: 150 },
                            duration: 1500,
                            maxZoom: 18,
                            linear: false
                        });
                    } else {
                        const bounds = new mapboxgl.LngLatBounds()
                            .extend(kioskLocation)
                            .extend([destinationLng, destinationLat]);
                        
                        map.fitBounds(bounds, {
                            padding: { top: 150, bottom: 150, left: 150, right: 150 },
                            duration: 1500,
                            maxZoom: 18
                        });
                    }
                }, 200);
            }).catch((error) => {
                console.error('Error displaying route, just flying to destination:', error);
                map.flyTo({
                    center: [destinationLng, destinationLat],
                    zoom: targetZoom,
                    duration: 1500
                });
            });
            
            resetLock();
        }
        
        if (gestureText) {
            gestureText.textContent = gesture;
            const colors = {
                'pinch': '#FFC107',
                'fist': '#F44336',
                'pointer': '#2196F3',
                'pan_gesture': '#4CAF50',
                'share': '#9C27B0',
                'open_palm': '#9E9E9E',
                'no_hand': '#9E9E9E',
                'no_action': '#9E9E9E'
            };
            gestureText.style.color = colors[gesture] || '#9E9E9E';
        }
        
        if (isQrVisible && currentDestination && gesture !== 'open_palm') {
            const qrOverlay = document.getElementById('qr-overlay');
            if (qrOverlay && qrOverlay.style.display === 'none') {
                qrOverlay.style.display = 'block';
            }
        }
        
        if (gesture === 'pointer') {
            lastPointerGestureTime = Date.now();
            resetPanState();
            resetZoomState();
            
            if (handCursor && video) {
                const indexTip = landmarks[8];
                const screenX = (1.0 - indexTip.x) * window.innerWidth;
                const screenY = indexTip.y * window.innerHeight;
                
                let hasMoved = false;
                if (lastCursorPos.x !== null && lastCursorPos.y !== null) {
                    const deltaX = Math.abs(screenX - lastCursorPos.x);
                    const deltaY = Math.abs(screenY - lastCursorPos.y);
                    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                    
                    if (distance > DWELL_THRESHOLD) {
                        hasMoved = true;
                        if (isLocked) {
                            if (distance > DWELL_THRESHOLD * 2) {
                                resetLock();
                            }
                        }
                    }
                }
                
                handCursor.style.left = screenX + 'px';
                handCursor.style.top = screenY + 'px';
                handCursor.style.display = 'block';
                
                if (!isLocked) {
                    if (hasMoved || lastCursorPos.x === null) {
                        stillTime = 0;
                        if (dwellTimer) {
                            clearTimeout(dwellTimer);
                            dwellTimer = null;
                        }
                    } else {
                        const now = Date.now();
                        if (stillTime === 0) {
                            stillTime = now;
                        }
                        
                        const elapsed = now - stillTime;
                        
                        if (!dwellTimer && elapsed >= DWELL_DURATION) {
                            checkAndLockPosition(screenX, screenY, handCursor);
                        } else if (!dwellTimer) {
                            const remaining = DWELL_DURATION - elapsed;
                            dwellTimer = setTimeout(() => {
                                if (!isLocked) {
                                    checkAndLockPosition(screenX, screenY, handCursor);
                                }
                            }, remaining);
                        }
                    }
                }
                
                lastCursorPos = { x: screenX, y: screenY };
            }
            
        } else if (gesture === 'pan_gesture') {
            const timeSincePointer = Date.now() - lastPointerGestureTime;
            if (timeSincePointer >= PINCH_TRANSITION_WINDOW || !isLocked) {
                resetPointerState();
            }
            resetZoomState();
            
            if (video) {
                const extendedFingers = [];
                if (isFingerExtended(landmarks[8], landmarks[6], landmarks[5])) extendedFingers.push(landmarks[8]);
                if (isFingerExtended(landmarks[12], landmarks[10], landmarks[9])) extendedFingers.push(landmarks[12]);
                if (isFingerExtended(landmarks[16], landmarks[14], landmarks[13])) extendedFingers.push(landmarks[16]);
                if (isFingerExtended(landmarks[20], landmarks[18], landmarks[17])) extendedFingers.push(landmarks[20]);
                
                let rawHandPos;
                if (extendedFingers.length >= 2) {
                    const finger1 = extendedFingers[0];
                    const finger2 = extendedFingers[1];
                    const midX = (finger1.x + finger2.x) / 2;
                    const midY = (finger1.y + finger2.y) / 2;
                    rawHandPos = {
                        x: (1.0 - midX) * window.innerWidth,
                        y: midY * window.innerHeight
                    };
                } else {
                    const wrist = landmarks[0];
                    rawHandPos = {
                        x: (1.0 - wrist.x) * window.innerWidth,
                        y: wrist.y * window.innerHeight
                    };
                }
                
                if (smoothedHandPos === null) {
                    smoothedHandPos = rawHandPos;
                } else {
                    smoothedHandPos = {
                        x: smoothedHandPos.x + (rawHandPos.x - smoothedHandPos.x) * PAN_SMOOTHING_FACTOR,
                        y: smoothedHandPos.y + (rawHandPos.y - smoothedHandPos.y) * PAN_SMOOTHING_FACTOR
                    };
                }
                
                lastKnownHandPos = smoothedHandPos;
                
                if (isPanning) {
                    const currentHandPos = smoothedHandPos;
                    const deltaX = currentHandPos.x - panStartPos.x;
                    const deltaY = currentHandPos.y - panStartPos.y;
                    
                    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                    if (distance >= MIN_PAN_THRESHOLD) {
                        map.panBy([-deltaX, -deltaY], { animate: false });
                        panStartPos = currentHandPos;
                    }
                } else if (!isPrimingPan) {
                    isPrimingPan = true;
                    
                    panPrimingTimer = setTimeout(() => {
                        isPanning = true;
                        isPrimingPan = false;
                        
                        if (lastKnownHandPos) {
                            panStartPos = lastKnownHandPos;
                        }
                    }, PAN_PRIME_TIME);
                }
            }
            
            if (handCursor) {
                handCursor.style.display = 'none';
            }
            
        } else if (gesture === 'fist') {
            const timeSincePointer = Date.now() - lastPointerGestureTime;
            if (timeSincePointer >= PINCH_TRANSITION_WINDOW || !isLocked) {
                resetPointerState();
            }
            resetPanState();
            
            if (video) {
                const wrist = landmarks[0];
                const currentHandY = wrist.y * window.innerHeight;
                
                if (lastKnownHandPos === null) {
                    lastKnownHandPos = { x: 0, y: currentHandY };
                } else {
                    lastKnownHandPos.y = currentHandY;
                }
                
                if (isZooming) {
                    const handY = lastKnownHandPos.y;
                    const deltaY = handY - zoomStartY;
                    
                    if (deltaY < -ZOOM_THRESHOLD) {
                        map.zoomIn({ animate: false });
                        zoomStartY = handY;
                    } else if (deltaY > ZOOM_THRESHOLD) {
                        map.zoomOut({ animate: false });
                        zoomStartY = handY;
                    }
                } else if (!isPrimingZoom) {
                    isPrimingZoom = true;
                    
                    zoomPrimingTimer = setTimeout(() => {
                        isZooming = true;
                        isPrimingZoom = false;
                        
                        if (lastKnownHandPos) {
                            zoomStartY = lastKnownHandPos.y;
                        }
                    }, ZOOM_PRIME_TIME);
                }
            }
            
            if (handCursor) {
                handCursor.style.display = 'none';
            }
            
        } else if (gesture === 'share') {
            if (currentDestination) {
                const qrOverlay = document.getElementById('qr-overlay');
                const qrCodeDiv = document.getElementById('qrcode');
                
                if (qrOverlay && qrCodeDiv) {
                    if (!isQrVisible || qrCodeDiv.innerHTML === '') {
                        qrCodeDiv.innerHTML = '';
                        
                        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${kioskLocation[1]},${kioskLocation[0]}&destination=${currentDestination[1]},${currentDestination[0]}&travelmode=walking`;
                        
                        if (typeof QRCode !== 'undefined') {
                            if (qrCodeInstance) {
                                qrCodeDiv.innerHTML = '';
                            }
                            
                            qrCodeInstance = new QRCode(qrCodeDiv, {
                                text: googleMapsUrl,
                                width: 150,
                                height: 150
                            });
                        }
                    }
                    
                    qrOverlay.style.display = 'block';
                    isQrVisible = true;
                }
            }
            
            if (handCursor) {
                handCursor.style.display = 'none';
            }
            
        } else if (gesture === 'open_palm') {
            const timeSincePointer = Date.now() - lastPointerGestureTime;
            if (timeSincePointer >= PINCH_TRANSITION_WINDOW || !isLocked) {
                resetPointerState();
            }
            resetPanState();
            resetZoomState();
            
            if (handCursor) {
                handCursor.style.display = 'none';
            }
            
        } else {
            const timeSincePointer = Date.now() - lastPointerGestureTime;
            if (gesture === 'pinch' && isLocked) {
                if (handCursor) {
                    handCursor.style.display = 'none';
                }
            } else {
                if (timeSincePointer >= PINCH_TRANSITION_WINDOW || !isLocked) {
                    resetPointerState();
                }
                resetPanState();
                resetZoomState();
                
                if (handCursor) {
                    handCursor.style.display = 'none';
                }
            }
            
            if (isQrVisible && currentDestination) {
                const qrOverlay = document.getElementById('qr-overlay');
                if (qrOverlay && qrOverlay.style.display === 'none') {
                    qrOverlay.style.display = 'block';
                }
            }
        }
        
        previousGesture = gesture;
    } else {
        if (gestureText) {
            gestureText.textContent = 'no hand';
            gestureText.style.color = '#9E9E9E';
        }
        
        if (handCursor) {
            handCursor.style.display = 'none';
        }
        
        if (isLocked) {
            resetLock();
        }
        
        if (isPanning) {
            isPanning = false;
            panStartPos = null;
            smoothedHandPos = null;
        }
        
        if (isPrimingPan) {
            clearTimeout(panPrimingTimer);
            isPrimingPan = false;
            panPrimingTimer = null;
        }
        
        if (isZooming) {
            isZooming = false;
            zoomStartY = null;
        }
        
        if (isPrimingZoom) {
            clearTimeout(zoomPrimingTimer);
            isPrimingZoom = false;
            zoomPrimingTimer = null;
        }
        
        previousGesture = null;
        
        const timeSinceLastGesture = Date.now() - lastGestureTime;
        if (timeSinceLastGesture >= RESET_TIMEOUT) {
            resetToKiosk();
            lastGestureTime = Date.now();
        } else if (!resetTimer) {
            resetTimer = setTimeout(() => {
                resetToKiosk();
            }, RESET_TIMEOUT - timeSinceLastGesture);
        }
    }
}

async function setupWebcam() {
    video = document.getElementById('webcam');
    
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480 }
        });
        video.srcObject = stream;
        
        await new Promise((resolve) => {
            video.onloadedmetadata = () => {
                video.play();
                resolve();
            };
        });
        
        console.log('Webcam initialized successfully');
    } catch (error) {
        console.error('Error accessing webcam:', error);
        alert('Could not access webcam. Please ensure permissions are granted.');
    }
}

function getDistance(landmark1, landmark2) {
    const dx = landmark1.x - landmark2.x;
    const dy = landmark1.y - landmark2.y;
    const dz = landmark1.z - landmark2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function isFingerExtended(tip, pip, mcp) {
    return tip.y < pip.y;
}

function isFingerClosed(tip, pip) {
    return tip.y > pip.y;
}

function detectGesture(landmarks) {
    if (!landmarks || landmarks.length === 0) {
        return 'no_hand';
    }
    
    // Get key landmarks
    const thumbTip = landmarks[4];      // Thumb tip
    const thumbIP = landmarks[3];       // Thumb IP joint
    const thumbMCP = landmarks[2];      // Thumb MCP joint
    
    const indexTip = landmarks[8];      // Index finger tip
    const indexPIP = landmarks[6];      // Index PIP joint
    const indexMCP = landmarks[5];      // Index MCP joint
    
    const middleTip = landmarks[12];    // Middle finger tip
    const middlePIP = landmarks[10];    // Middle PIP joint
    const middleMCP = landmarks[9];     // Middle MCP joint
    
    const ringTip = landmarks[16];      // Ring finger tip
    const ringPIP = landmarks[14];      // Ring PIP joint
    const ringMCP = landmarks[13];      // Ring MCP joint
    
    const pinkyTip = landmarks[20];     // Pinky tip
    const pinkyPIP = landmarks[18];     // Pinky PIP joint
    const pinkyMCP = landmarks[17];     // Pinky MCP joint
    
    const wrist = landmarks[0];
    
    const pinchDistance = getDistance(thumbTip, indexTip);
    if (pinchDistance < 0.05) {
        return 'pinch';
    }
    
    const indexExtended = isFingerExtended(indexTip, indexPIP, indexMCP);
    const middleExtended = isFingerExtended(middleTip, middlePIP, middleMCP);
    const ringExtended = isFingerExtended(ringTip, ringPIP, ringMCP);
    const pinkyExtended = isFingerExtended(pinkyTip, pinkyPIP, pinkyMCP);
    
    const extendedFingerCount = [indexExtended, middleExtended, ringExtended, pinkyExtended]
        .filter(extended => extended).length;
    
    if (extendedFingerCount === 1 && indexExtended) {
        return 'pointer';
    }
    
    if (extendedFingerCount === 2) {
        return 'pan_gesture';
    }
    
    if (extendedFingerCount === 3 && indexExtended && middleExtended && ringExtended && !pinkyExtended) {
        return 'share';
    }
    
    if (extendedFingerCount === 0) {
        return 'fist';
    }
    
    if (extendedFingerCount >= 4) {
        return 'open_palm';
    }
    
    return 'no_action';
}

function startCamera() {
    if (typeof Camera === 'undefined') {
        console.error('MediaPipe Camera utils not loaded');
        return;
    }
    
    camera = new Camera(video, {
        onFrame: async () => {
            await hands.send({ image: video });
        },
        width: 640,
        height: 480
    });
    camera.start();
}

function waitForMediaPipe(maxAttempts = 100) {
    return new Promise((resolve, reject) => {
        let attempts = 0;
        const checkInterval = setInterval(() => {
            attempts++;
            // Check both the loaded flag and the actual classes
            if ((window.mediapipeLoaded || typeof Hands !== 'undefined') && 
                (typeof Hands !== 'undefined' && typeof Camera !== 'undefined')) {
                clearInterval(checkInterval);
                resolve();
            } else if (attempts >= maxAttempts) {
                clearInterval(checkInterval);
                resolve();
            }
        }, 100);
    });
}

async function startApp() {
    try {
        await setupWebcam();
    } catch (error) {
        console.error('Failed to get webcam access:', error);
        alert('Please allow camera access to use this application.');
        return;
    }
    
    await waitForMediaPipe();
    
    try {
        initializeHands();
        startCamera();
    } catch (error) {
        console.error('MediaPipe initialization failed, but webcam is available:', error);
    }
    
    initializeVoiceRecognition();
    
    window.addEventListener('beforeunload', () => {
        logMetricsToConsole();
    });
    
    setInterval(() => {
        logMetricsToConsole();
    }, 60000);
}

function logMetricsToConsole() {
    evaluationData.endTime = Date.now();
    evaluationData.duration = evaluationData.endTime - evaluationData.startTime;
    
    console.log('=== Evaluation Metrics ===');
    console.log('Session ID:', evaluationData.sessionId);
    console.log('Duration:', (evaluationData.duration / 1000).toFixed(2), 'seconds');
    console.log('Total Gestures:', evaluationData.metrics.totalGestures);
    console.log('Total Voice Commands:', evaluationData.metrics.totalVoiceCommands);
    console.log('Total Selections:', evaluationData.metrics.totalSelections);
    console.log('Total Routes:', evaluationData.metrics.totalRoutes);
    console.log('Total Errors:', evaluationData.metrics.totalErrors);
    console.log('Avg Gesture Response Time:', evaluationData.metrics.averageGestureResponseTime.toFixed(2), 'ms');
    console.log('Avg Voice Response Time:', evaluationData.metrics.averageVoiceResponseTime.toFixed(2), 'ms');
    console.log('Avg Dwell Time:', evaluationData.metrics.averageDwellTime.toFixed(2), 'ms');
    
    if (Object.keys(evaluationData.metrics.gestureTypes).length > 0) {
        console.log('Gesture Types:', evaluationData.metrics.gestureTypes);
    }
    if (Object.keys(evaluationData.metrics.voiceCommandTypes).length > 0) {
        console.log('Voice Command Types:', evaluationData.metrics.voiceCommandTypes);
    }
    console.log('========================');
}

function logGesture(gestureType, timestamp = Date.now()) {
    if (!isEvaluationActive) return;
    
    const responseTime = currentInteractionStartTime ? 
        timestamp - currentInteractionStartTime : null;
    
    const logEntry = {
        type: 'gesture',
        gesture: gestureType,
        timestamp: timestamp,
        responseTime: responseTime,
        sessionTime: timestamp - evaluationData.startTime
    };
    
    evaluationData.interactions.push(logEntry);
    evaluationData.gestures.push(logEntry);
    evaluationData.metrics.totalGestures++;
    
    if (!evaluationData.metrics.gestureTypes[gestureType]) {
        evaluationData.metrics.gestureTypes[gestureType] = 0;
    }
    evaluationData.metrics.gestureTypes[gestureType]++;
    
    if (responseTime !== null) {
        evaluationData.performance.gestureResponseTimes.push(responseTime);
        updateAverageResponseTime('gesture');
    }
    
    currentInteractionStartTime = timestamp;
}

function logVoiceCommand(command, timestamp = Date.now()) {
    if (!isEvaluationActive) return;
    
    const responseTime = currentInteractionStartTime ? 
        timestamp - currentInteractionStartTime : null;
    
    const logEntry = {
        type: 'voice',
        command: command,
        timestamp: timestamp,
        responseTime: responseTime,
        sessionTime: timestamp - evaluationData.startTime
    };
    
    evaluationData.interactions.push(logEntry);
    evaluationData.voiceCommands.push(logEntry);
    evaluationData.metrics.totalVoiceCommands++;
    
    const commandType = command.split(' ')[0] + ' ' + (command.split(' ')[1] || '');
    if (!evaluationData.metrics.voiceCommandTypes[commandType]) {
        evaluationData.metrics.voiceCommandTypes[commandType] = 0;
    }
    evaluationData.metrics.voiceCommandTypes[commandType]++;
    
    if (responseTime !== null) {
        evaluationData.performance.voiceResponseTimes.push(responseTime);
        updateAverageResponseTime('voice');
    }
    
    currentInteractionStartTime = timestamp;
}

function logSelection(feature, method, timestamp = Date.now()) {
    if (!isEvaluationActive) return;
    
    const logEntry = {
        type: 'selection',
        method: method, // 'gesture' or 'voice'
        featureName: feature.properties?.title || feature.properties?.name || feature.fullName || 'Unknown',
        coordinates: feature.geometry.coordinates,
        timestamp: timestamp,
        sessionTime: timestamp - evaluationData.startTime
    };
    
    evaluationData.interactions.push(logEntry);
    evaluationData.selections.push(logEntry);
    evaluationData.metrics.totalSelections++;
}

function logRoute(start, end, duration, timestamp = Date.now()) {
    if (!isEvaluationActive) return;
    
    const logEntry = {
        type: 'route',
        start: start,
        end: end,
        fetchDuration: duration,
        timestamp: timestamp,
        sessionTime: timestamp - evaluationData.startTime
    };
    
    evaluationData.interactions.push(logEntry);
    evaluationData.routes.push(logEntry);
    evaluationData.performance.routeFetchTimes.push(duration);
    evaluationData.metrics.totalRoutes++;
}

function logError(errorType, errorMessage, timestamp = Date.now()) {
    if (!isEvaluationActive) return;
    
    const logEntry = {
        type: 'error',
        errorType: errorType,
        message: errorMessage,
        timestamp: timestamp,
        sessionTime: timestamp - evaluationData.startTime
    };
    
    evaluationData.interactions.push(logEntry);
    evaluationData.errors.push(logEntry);
    evaluationData.metrics.totalErrors++;
}

function logDwellToLock(dwellTime) {
    if (!isEvaluationActive) return;
    
    evaluationData.performance.dwellToLockTimes.push(dwellTime);
    
    const total = evaluationData.performance.dwellToLockTimes.reduce((a, b) => a + b, 0);
    evaluationData.metrics.averageDwellTime = total / evaluationData.performance.dwellToLockTimes.length;
}

function updateAverageResponseTime(type) {
    if (type === 'gesture') {
        const times = evaluationData.performance.gestureResponseTimes;
        if (times.length > 0) {
            const total = times.reduce((a, b) => a + b, 0);
            evaluationData.metrics.averageGestureResponseTime = total / times.length;
        }
    } else if (type === 'voice') {
        const times = evaluationData.performance.voiceResponseTimes;
        if (times.length > 0) {
            const total = times.reduce((a, b) => a + b, 0);
            evaluationData.metrics.averageVoiceResponseTime = total / times.length;
        }
    }
}


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
} else {
    startApp();
}

