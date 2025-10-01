// API Configuration
const API_BASE_URL = 'http://127.0.0.1:5001';

// Global variables
let allPets = [];
let filteredPets = [];

// DOM Elements
const petsGrid = document.getElementById('petsGrid');
const loading = document.getElementById('loading');
const noPets = document.getElementById('noPets');
const petsCount = document.getElementById('petsCount');
const searchInput = document.getElementById('searchInput');
const speciesFilter = document.getElementById('speciesFilter');
const breedFilter = document.getElementById('breedFilter');
const availableOnly = document.getElementById('availableOnly');
const petModal = document.getElementById('petModal');
const modalBody = document.getElementById('modalBody');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadPets();
    setupEventListeners();
    setupNavigation();
});

// Load pets from API
async function loadPets() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/v1/pets/`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        allPets = await response.json();
        filteredPets = [...allPets];
        displayPets();
        updatePetsCount();
        populateBreedFilter();
        
    } catch (error) {
        console.error('Error loading pets:', error);
        showError('Failed to load pets. Please make sure the API server is running on port 5001.');
    } finally {
        showLoading(false);
    }
}

// Display pets in the grid
function displayPets() {
    if (filteredPets.length === 0) {
        petsGrid.style.display = 'none';
        noPets.style.display = 'block';
        return;
    }
    
    petsGrid.style.display = 'grid';
    noPets.style.display = 'none';
    
    petsGrid.innerHTML = filteredPets.map(pet => createPetCard(pet)).join('');
}

// Create pet card HTML
function createPetCard(pet) {
    const speciesEmoji = getSpeciesEmoji(pet.species);
    const statusClass = pet.is_adopted ? 'status-adopted' : 'status-available';
    const statusText = pet.is_adopted ? 'Adopted' : 'Available';
    const adoptButton = pet.is_adopted 
        ? '<button class="adopt-button" disabled>Already Adopted</button>'
        : `<button class="adopt-button" onclick="adoptPet(${pet.id})">Adopt Me!</button>`;
    
    return `
        <div class="pet-card" onclick="showPetDetails(${pet.id})">
            <div class="pet-image">
                ${speciesEmoji}
            </div>
            <div class="pet-info">
                <h3 class="pet-name">${pet.name}</h3>
                <div class="pet-details">
                    <strong>${pet.species}</strong> • ${pet.breed || 'Mixed Breed'} • ${pet.age || 'Unknown'} years old
                </div>
                <p class="pet-description">${pet.description || 'No description available.'}</p>
                <div class="pet-status">
                    <span class="status-badge ${statusClass}">${statusText}</span>
                    ${adoptButton}
                </div>
            </div>
        </div>
    `;
}

// Get emoji for species
function getSpeciesEmoji(species) {
    const emojis = {
        'Dog': '🐕',
        'Cat': '🐱',
        'Bird': '🐦',
        'Fish': '🐠',
        'Rabbit': '🐰',
        'Hamster': '🐹'
    };
    return emojis[species] || '🐾';
}

// Show pet details in modal
async function showPetDetails(petId) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/pets/${petId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const pet = await response.json();
        const speciesEmoji = getSpeciesEmoji(pet.species);
        const statusClass = pet.is_adopted ? 'status-adopted' : 'status-available';
        const statusText = pet.is_adopted ? 'Adopted' : 'Available';
        const adoptButton = pet.is_adopted 
            ? '<button class="adopt-button" disabled>Already Adopted</button>'
            : `<button class="adopt-button" onclick="adoptPet(${pet.id}); closeModal();">Adopt Me!</button>`;
        
        modalBody.innerHTML = `
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="font-size: 5rem; margin-bottom: 1rem;">${speciesEmoji}</div>
                <h2 style="color: #333; margin-bottom: 0.5rem;">${pet.name}</h2>
                <div style="color: #666; margin-bottom: 1rem;">
                    <strong>${pet.species}</strong> • ${pet.breed || 'Mixed Breed'} • ${pet.age || 'Unknown'} years old
                </div>
                <span class="status-badge ${statusClass}">${statusText}</span>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #333; margin-bottom: 1rem;">About ${pet.name}</h3>
                <p style="color: #666; line-height: 1.6; margin-bottom: 1rem;">
                    ${pet.description || 'No description available for this adorable pet.'}
                </p>
                <p style="color: #888; font-size: 0.9rem;">
                    Added to our store on ${new Date(pet.created_at).toLocaleDateString()}
                </p>
            </div>
            
            <div style="text-align: center;">
                ${adoptButton}
            </div>
        `;
        
        petModal.style.display = 'block';
        
    } catch (error) {
        console.error('Error loading pet details:', error);
        showError('Failed to load pet details.');
    }
}

// Adopt a pet
async function adoptPet(petId) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/pets/${petId}/adopt`, {
            method: 'PUT'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const updatedPet = await response.json();
        
        // Update the pet in our local arrays
        const petIndex = allPets.findIndex(pet => pet.id === petId);
        if (petIndex !== -1) {
            allPets[petIndex] = updatedPet;
        }
        
        const filteredIndex = filteredPets.findIndex(pet => pet.id === petId);
        if (filteredIndex !== -1) {
            filteredPets[filteredIndex] = updatedPet;
        }
        
        // Refresh the display
        displayPets();
        updatePetsCount();
        
        showToast(`🎉 Congratulations! ${updatedPet.name} has been adopted!`);
        
    } catch (error) {
        console.error('Error adopting pet:', error);
        if (error.message.includes('already adopted')) {
            showError('This pet has already been adopted!');
        } else {
            showError('Failed to adopt pet. Please try again.');
        }
    }
}

// Filter pets based on search and filters
function filterPets() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedSpecies = speciesFilter.value;
    const selectedBreed = breedFilter.value;
    const showAvailableOnly = availableOnly.checked;
    
    filteredPets = allPets.filter(pet => {
        const matchesSearch = !searchTerm || 
            pet.name.toLowerCase().includes(searchTerm) ||
            pet.species.toLowerCase().includes(searchTerm) ||
            (pet.breed && pet.breed.toLowerCase().includes(searchTerm)) ||
            (pet.description && pet.description.toLowerCase().includes(searchTerm));
        
        const matchesSpecies = !selectedSpecies || pet.species === selectedSpecies;
        const matchesBreed = !selectedBreed || (pet.breed && pet.breed === selectedBreed);
        const matchesAvailability = !showAvailableOnly || !pet.is_adopted;
        
        return matchesSearch && matchesSpecies && matchesBreed && matchesAvailability;
    });
    
    displayPets();
    updatePetsCount();
}

// Populate breed filter based on selected species
function populateBreedFilter() {
    const selectedSpecies = speciesFilter.value;
    const breeds = [...new Set(
        allPets
            .filter(pet => !selectedSpecies || pet.species === selectedSpecies)
            .map(pet => pet.breed)
            .filter(breed => breed)
    )].sort();
    
    breedFilter.innerHTML = '<option value="">All Breeds</option>';
    breeds.forEach(breed => {
        breedFilter.innerHTML += `<option value="${breed}">${breed}</option>`;
    });
}

// Update pets count display
function updatePetsCount() {
    const total = filteredPets.length;
    const available = filteredPets.filter(pet => !pet.is_adopted).length;
    const adopted = filteredPets.filter(pet => pet.is_adopted).length;
    
    petsCount.textContent = `Showing ${total} pets (${available} available, ${adopted} adopted)`;
}

// Show/hide loading state
function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
    petsGrid.style.display = show ? 'none' : 'grid';
    noPets.style.display = 'none';
}

// Show error message
function showError(message) {
    showToast(message, 'error');
}

// Show toast notification
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'flex';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 4000);
}

// Close modal
function closeModal() {
    petModal.style.display = 'none';
}

// Scroll to pets section
function scrollToPets() {
    document.getElementById('pets').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search and filter events
    searchInput.addEventListener('input', filterPets);
    speciesFilter.addEventListener('change', () => {
        populateBreedFilter();
        filterPets();
    });
    breedFilter.addEventListener('change', filterPets);
    availableOnly.addEventListener('change', filterPets);
    
    // Modal events
    window.addEventListener('click', (event) => {
        if (event.target === petModal) {
            closeModal();
        }
    });
    
    // Keyboard events
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Scroll to section
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }
        });
    });
}

// Handle API connection errors gracefully
window.addEventListener('error', (event) => {
    if (event.message.includes('fetch')) {
        showError('Unable to connect to the pet API. Please make sure the server is running on port 5001.');
    }
});

// Add some fun interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to pet cards
    const style = document.createElement('style');
    style.textContent = `
        .pet-card:hover .pet-image {
            transform: scale(1.05);
            transition: transform 0.3s ease;
        }
        
        .pet-card:hover .pet-name {
            color: #667eea;
            transition: color 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});
