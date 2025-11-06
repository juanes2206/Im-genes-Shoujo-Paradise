// Datos de los personajes shoujo
const characters = [
    { 
        id: 1, 
        name: "Yukari Hayasaka", 
        anime: "Paradise Kiss", 
        role: "Protagonista",
        description: "Estudiante modelo que descubre el mundo de la moda",
        color: "var(--gradient-pink)",
        icon: "👗",
        popularity: 95
    },
    { 
        id: 2, 
        name: "George Koizumi", 
        anime: "Paradise Kiss", 
        role: "Diseñador",
        description: "Talentoso diseñador y líder de Paradise Kiss",
        color: "var(--gradient-mint)",
        icon: "🎨",
        popularity: 88
    },
    { 
        id: 3, 
        name: "Miracle Yang", 
        anime: "Paradise Kiss", 
        role: "Diseñadora",
        description: "Estilista con un gusto único y extravagante",
        color: "var(--gradient-peach)",
        icon: "💇‍♀️",
        popularity: 82
    },
    { 
        id: 4, 
        name: "Nanami Momozono", 
        anime: "Kamisama Kiss", 
        role: "Diosa Terrestre",
        description: "Joven que se convierte en diosa de un santuario",
        color: "var(--gradient-lavender)",
        icon: "🌸",
        popularity: 92
    },
    { 
        id: 5, 
        name: "Tomoe", 
        anime: "Kamisama Kiss", 
        role: "Familiar Zorro",
        description: "Poderoso y orgulloso zorro familiar de Nanami",
        color: "var(--gradient-pink)",
        icon: "🦊",
        popularity: 96
    },
    { 
        id: 6, 
        name: "Mizuki", 
        anime: "Kamisama Kiss", 
        role: "Serpiente",
        description: "Serpiente que se enamora de Nanami",
        color: "var(--gradient-mint)",
        icon: "🐍",
        popularity: 85
    },
    { 
        id: 7, 
        name: "Nana Osaki", 
        anime: "Nana", 
        role: "Cantante",
        description: "Vocalista de la banda Black Stones",
        color: "var(--gradient-purple)",
        icon: "🎤",
        popularity: 98
    },
    { 
        id: 8, 
        name: "Nana Komatsu", 
        anime: "Nana", 
        role: "Oficinista",
        description: "Joven que busca el amor verdadero en Tokio",
        color: "var(--gradient-pink)",
        icon: "💕",
        popularity: 90
    },
    { 
        id: 9, 
        name: "Ren Honjo", 
        anime: "Nana", 
        role: "Guitarrista",
        description: "Guitarrista de Trapnest y ex de Nana Osaki",
        color: "var(--gradient-gold)",
        icon: "🎸",
        popularity: 89
    },
    { 
        id: 10, 
        name: "Isabella", 
        anime: "Paradise Kiss", 
        role: "Modelo",
        description: "Modelo profesional y amiga de Yukari",
        color: "var(--gradient-lavender)",
        icon: "💃",
        popularity: 80
    },
    { 
        id: 11, 
        name: "Kurama", 
        anime: "Kamisama Kiss", 
        role: "Tengu",
        description: "Líder de los tengu y rival de Tomoe",
        color: "var(--gradient-purple)",
        icon: "👺",
        popularity: 78
    },
    { 
        id: 12, 
        name: "Shinichi Okazaki", 
        anime: "Nana", 
        role: "Bajista",
        description: "Bajista de Black Stones y novio de Nana Komatsu",
        color: "var(--gradient-mint)",
        icon: "🎸",
        popularity: 84
    }
];

// Sistema de logros
const achievements = [
    { id: 1, name: "Primer Amor", desc: "Selecciona tu primer personaje", icon: "💖", unlocked: false },
    { id: 2, name: "Coleccionista", desc: "Selecciona 5 personajes", icon: "⭐", unlocked: false },
    { id: 3, name: "Fan Devota", desc: "Selecciona todos los personajes de un anime", icon: "🎭", unlocked: false },
    { id: 4, name: "Completista", desc: "Selecciona 10 personajes", icon: "🏆", unlocked: false }
];

// Elementos del DOM
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.querySelector('.theme-text');
const body = document.body;
const charactersGrid = document.getElementById('charactersGrid');
const selectionList = document.getElementById('selectionList');
const totalCharacters = document.getElementById('totalCharacters');
const selectedCount = document.getElementById('selectedCount');
const totalSelected = document.getElementById('totalSelected');
const paradiseCount = document.getElementById('paradiseCount');
const kamisamaCount = document.getElementById('kamisamaCount');
const clearAllBtn = document.getElementById('clearAllBtn');
const saveListBtn = document.getElementById('saveListBtn');
const confirmationModal = document.getElementById('confirmationModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const totalSelections = document.getElementById('totalSelections');
const filterBtns = document.querySelectorAll('.filter-btn');
const achievementsGrid = document.getElementById('achievementsGrid');

// Estado de la aplicación
let selectedCharacters = [];
let currentFilter = 'all';
let totalModifications = 0;

// Función para aplicar el tema
function applyTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Modo Claro';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Modo Oscuro';
        localStorage.setItem('theme', 'light');
    }
}

// Función para alternar el tema
function toggleTheme() {
    if (body.classList.contains('dark-mode')) {
        applyTheme('light');
    } else {
        applyTheme('dark');
    }
}

// Función para renderizar personajes
function renderCharacters() {
    charactersGrid.innerHTML = '';
    
    const filteredCharacters = currentFilter === 'all' 
        ? characters 
        : characters.filter(char => char.anime === currentFilter);
    
    filteredCharacters.forEach(character => {
        const characterCard = document.createElement('div');
        characterCard.className = `character-card ${selectedCharacters.some(c => c.id === character.id) ? 'selected' : ''}`;
        characterCard.dataset.id = character.id;
        characterCard.dataset.anime = character.anime;
        
        characterCard.innerHTML = `
            <div class="anime-badge">${character.anime}</div>
            <div class="selection-indicator">✓</div>
            <div class="character-image" style="background: ${character.color}">
                ${character.icon}
            </div>
            <div class="character-overlay">
                <span class="character-name">${character.name}</span>
                <span class="character-info">${character.role}</span>
            </div>
        `;
        
        characterCard.addEventListener('click', () => toggleSelection(character));
        charactersGrid.appendChild(characterCard);
    });
}

// Función para alternar selección
function toggleSelection(character) {
    const existingIndex = selectedCharacters.findIndex(c => c.id === character.id);
    
    if (existingIndex === -1) {
        // Agregar a la lista
        selectedCharacters.push(character);
        showSelectionAnimation(character.id);
        totalModifications++;
        
        // Verificar logros
        checkAchievements();
    } else {
        // Remover de la lista
        selectedCharacters.splice(existingIndex, 1);
    }
    
    updateSelectionList();
    updateStats();
    renderCharacters();
}

// Función para mostrar animación de selección
function showSelectionAnimation(characterId) {
    const card = document.querySelector(`.character-card[data-id="${characterId}"]`);
    if (card) {
        card.style.animation = 'bounce 0.3s ease';
        setTimeout(() => {
            card.style.animation = '';
        }, 300);
    }
}

// Función para actualizar la lista de selección
function updateSelectionList() {
    if (selectedCharacters.length === 0) {
        selectionList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">💫</div>
                <h3>Tu lista está vacía</h3>
                <p>Haz clic en los personajes para agregarlos a tus favoritos</p>
            </div>
        `;
        return;
    }
    
    selectionList.innerHTML = '';
    selectedCharacters.forEach((character, index) => {
        const selectionItem = document.createElement('div');
        selectionItem.className = 'selection-item';
        selectionItem.style.animationDelay = `${index * 0.1}s`;
        
        selectionItem.innerHTML = `
            <div class="item-info">
                <div class="item-name">${character.name}</div>
                <div class="item-details">${character.anime} • ${character.role}</div>
            </div>
            <button class="delete-btn" data-id="${character.id}">✕</button>
        `;
        
        selectionItem.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            removeFromSelection(character.id);
        });
        
        selectionList.appendChild(selectionItem);
    });
}

// Función para eliminar de la selección
function removeFromSelection(characterId) {
    selectedCharacters = selectedCharacters.filter(c => c.id !== characterId);
    updateSelectionList();
    updateStats();
    renderCharacters();
}

// Función para actualizar estadísticas
function updateStats() {
    selectedCount.textContent = selectedCharacters.length;
    totalSelected.textContent = selectedCharacters.length;
    totalSelections.textContent = totalModifications;
    
    const paradise = selectedCharacters.filter(c => c.anime === 'Paradise Kiss').length;
    const kamisama = selectedCharacters.filter(c => c.anime === 'Kamisama Kiss').length;
    const nana = selectedCharacters.filter(c => c.anime === 'Nana').length;
    
    paradiseCount.textContent = paradise;
    kamisamaCount.textContent = kamisama;
}

// Función para limpiar toda la selección
function clearAllSelection() {
    if (selectedCharacters.length === 0) return;
    
    if (confirm('¿Estás seguro de que quieres limpiar toda tu lista de favoritos?')) {
        selectedCharacters = [];
        updateSelectionList();
        updateStats();
        renderCharacters();
        showNotification('🗑️ Lista de favoritos limpiada');
    }
}

// Función para guardar la lista
function saveList() {
    if (selectedCharacters.length === 0) {
        alert('Tu lista de favoritos está vacía. Agrega algunos personajes primero.');
        return;
    }
    
    // Simular guardado
    setTimeout(() => {
        confirmationModal.style.display = 'flex';
        showNotification('💾 Lista guardada correctamente');
    }, 500);
}

// Función para aplicar filtro
function applyFilter(filter) {
    currentFilter = filter;
    
    // Actualizar botones activos
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    
    renderCharacters();
}

// Función para verificar logros
function checkAchievements() {
    const totalSelected = selectedCharacters.length;
    
    // Primer amor
    if (totalSelected >= 1 && !achievements[0].unlocked) {
        achievements[0].unlocked = true;
        showAchievementUnlocked(achievements[0]);
    }
    
    // Coleccionista
    if (totalSelected >= 5 && !achievements[1].unlocked) {
        achievements[1].unlocked = true;
        showAchievementUnlocked(achievements[1]);
    }
    
    // Fan devota (todos los personajes de un anime)
    const animeCounts = {};
    selectedCharacters.forEach(char => {
        animeCounts[char.anime] = (animeCounts[char.anime] || 0) + 1;
    });
    
    const hasCompleteAnime = Object.values(animeCounts).some(count => 
        count === characters.filter(c => c.anime === Object.keys(animeCounts).find(k => animeCounts[k] === count)).length
    );
    
    if (hasCompleteAnime && !achievements[2].unlocked) {
        achievements[2].unlocked = true;
        showAchievementUnlocked(achievements[2]);
    }
    
    // Completista
    if (totalSelected >= 10 && !achievements[3].unlocked) {
        achievements[3].unlocked = true;
        showAchievementUnlocked(achievements[3]);
    }
    
    updateAchievements();
}

// Función para mostrar logro desbloqueado
function showAchievementUnlocked(achievement) {
    showNotification(`🏆 ¡Logro desbloqueado: ${achievement.name}!`);
}

// Función para actualizar logros
function updateAchievements() {
    achievementsGrid.innerHTML = '';
    
    achievements.forEach(achievement => {
        const achievementEl = document.createElement('div');
        achievementEl.className = `achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`;
        achievementEl.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-name">${achievement.name}</div>
        `;
        
        achievementsGrid.appendChild(achievementEl);
    });
}

// Función para mostrar notificación
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient-pink);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: var(--shadow-strong);
        z-index: 1000;
        font-weight: 600;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Función para inicializar la aplicación
function init() {
    // Configurar tema inicial
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            applyTheme('dark');
        }
    }
    
    // Configurar estadísticas iniciales
    totalCharacters.textContent = characters.length;
    updateStats();
    
    // Renderizar personajes
    renderCharacters();
    
    // Configurar event listeners
    themeToggle.addEventListener('click', toggleTheme);
    clearAllBtn.addEventListener('click', clearAllSelection);
    saveListBtn.addEventListener('click', saveList);
    closeModalBtn.addEventListener('click', () => confirmationModal.style.display = 'none');
    
    // Filtros
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });
    
    // Cerrar modal al hacer clic fuera
    confirmationModal.addEventListener('click', (e) => {
        if (e.target === confirmationModal) {
            confirmationModal.style.display = 'none';
        }
    });
    
    // Agregar algunos personajes seleccionados por defecto para demo
    setTimeout(() => {
        if (selectedCharacters.length === 0) {
            // Seleccionar los primeros 3 personajes automáticamente
            selectedCharacters.push(...characters.slice(0, 3));
            updateSelectionList();
            updateStats();
            renderCharacters();
            checkAchievements();
        }
    }, 1000);
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);