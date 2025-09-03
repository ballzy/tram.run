// Sample race data for China - matching the image exactly
const raceData = [
    {
        id: 1,
        title: "Beijing Marathon 2024",
        location: "Beijing Tiananmen Square",
        date: "2024-04-15",
        type: "road",
        distance: "full",
        participants: "30,000",
        province: "beijing",
        registrationStatus: "Registration Open",
        statusColor: "green"
    },
    {
        id: 2,
        title: "Hangzhou West Lake Trail Race",
        location: "West Lake, Hangzhou, Zhejiang",
        date: "2024-03-25",
        type: "trail",
        distance: "ultra",
        participants: "1,500",
        province: "zhejiang",
        registrationStatus: "Closing Soon",
        statusColor: "red"
    },
    {
        id: 3,
        title: "Shanghai Marathon",
        location: "Shanghai Bund",
        date: "2024-05-12",
        type: "road",
        distance: "full",
        participants: "28,000",
        province: "shanghai",
        registrationStatus: "Registration Open",
        statusColor: "green"
    },
    {
        id: 4,
        title: "Huangshan Trail Challenge",
        location: "Huangshan, Anhui",
        date: "2024-04-20",
        type: "trail",
        distance: "ultra",
        participants: "800",
        province: "anhui",
        registrationStatus: "Registration Closed",
        statusColor: "gray"
    },
    {
        id: 5,
        title: "Shenzhen Half Marathon",
        location: "Shenzhen Bay Park",
        date: "2024-06-08",
        type: "road",
        distance: "half",
        participants: "15,000",
        province: "guangdong",
        registrationStatus: "Registration Open",
        statusColor: "green"
    }
];

// Sample news data - matching the image exactly
const newsData = [
    {
        id: 1,
        title: "2024 China Marathon Race Calendar Released",
        date: "2024-02-15",
        content: "Over 200 marathon and trail races will be held nationwide throughout the year, providing more options for runners."
    },
    {
        id: 2,
        title: "New Race Safety Standards Implemented",
        date: "2024-02-10",
        content: "To ensure runner safety, all marathon events will implement new safety and medical support standards."
    },
    {
        id: 3,
        title: "Trail Running Rapidly Developing in China",
        date: "2024-02-05",
        content: "Trail running is experiencing explosive growth in China, with participation increasing by 40% compared to last year."
    },
    {
        id: 4,
        title: "Eco-friendly Marathon Concept Promoted",
        date: "2024-01-28",
        content: "More races are adopting environmental measures, reducing single-use items and promoting green running."
    }
];

// Registration status data - matching the image exactly
const registrationData = {
    "newly-open": [
        { title: "Beijing Marathon", date: "2024-04-15", status: "newly-open" },
        { title: "West Lake Trail Race", date: "2024-05-01", status: "newly-open" }
    ],
    "closing-soon": [
        { title: "Shanghai Marathon", date: "2024-03-20", status: "closing-soon" }
    ],
    "just-closed": [
        { title: "Shenzhen Half Marathon", date: "2024-02-28", status: "just-closed" },
        { title: "Huangshan Trail Challenge", date: "2024-03-10", status: "just-closed" }
    ]
};

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const advancedToggle = document.getElementById('advancedToggle');
const advancedSearch = document.getElementById('advancedSearch');
const upcomingRaces = document.getElementById('upcomingRaces');
const newsList = document.getElementById('newsList');
const registrationContent = document.getElementById('registrationContent');

// Global variables
let filteredRaces = [...raceData];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    initializeAdvancedSearch();
    loadUpcomingRaces();
    loadNews();
    loadRegistrationData();
    initializeTabs();
});

// Search functionality
function initializeSearch() {
    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('focus', showSuggestions);
    document.addEventListener('click', hideSuggestions);
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query.length < 2) {
        hideSuggestions();
        return;
    }
    
    const suggestions = getSearchSuggestions(query);
    displaySuggestions(suggestions);
}

function getSearchSuggestions(query) {
    const suggestions = [];
    
    // Search in race titles and locations
    raceData.forEach(race => {
        if (race.title.toLowerCase().includes(query) || 
            race.location.toLowerCase().includes(query)) {
            suggestions.push({
                text: race.title,
                subtitle: race.location,
                type: 'race'
            });
        }
    });
    
    // Search in provinces
    const provinces = [
        { name: 'Beijing 北京', value: 'beijing' },
        { name: 'Shanghai 上海', value: 'shanghai' },
        { name: 'Guangdong 广东', value: 'guangdong' },
        { name: 'Zhejiang 浙江', value: 'zhejiang' },
        { name: 'Jiangsu 江苏', value: 'jiangsu' },
        { name: 'Sichuan 四川', value: 'sichuan' },
        { name: 'Yunnan 云南', value: 'yunnan' },
        { name: 'Xinjiang 新疆', value: 'xinjiang' }
    ];
    
    provinces.forEach(province => {
        if (province.name.toLowerCase().includes(query)) {
            suggestions.push({
                text: province.name,
                subtitle: 'Province',
                type: 'location'
            });
        }
    });
    
    return suggestions.slice(0, 8); // Limit to 8 suggestions
}

function displaySuggestions(suggestions) {
    if (suggestions.length === 0) {
        hideSuggestions();
        return;
    }
    
    searchSuggestions.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item" data-type="${suggestion.type}">
            <div style="font-weight: 600;">${suggestion.text}</div>
            <div style="font-size: 0.9rem; color: #666;">${suggestion.subtitle}</div>
        </div>
    `).join('');
    
    searchSuggestions.style.display = 'block';
    
    // Add click handlers to suggestions
    searchSuggestions.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
            const text = item.querySelector('div').textContent;
            searchInput.value = text;
            hideSuggestions();
            performSearch(text);
        });
    });
}

function hideSuggestions() {
    searchSuggestions.style.display = 'none';
}

function performSearch(query) {
    // This would typically filter the race data and update the display
    console.log('Searching for:', query);
    // For now, we'll just log the search
}

// Advanced search functionality
function initializeAdvancedSearch() {
    advancedToggle.addEventListener('click', toggleAdvancedSearch);
    
    // Add event listeners to filter inputs
    const filterInputs = document.querySelectorAll('#advancedSearch select, #advancedSearch input');
    filterInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });
    
    document.querySelector('.apply-filters-btn').addEventListener('click', applyFilters);
}

function toggleAdvancedSearch() {
    advancedSearch.classList.toggle('active');
    const isActive = advancedSearch.classList.contains('active');
    advancedToggle.textContent = isActive ? 'Hide Advanced Search' : 'Advanced Search';
}

function applyFilters() {
    const province = document.getElementById('provinceFilter').value;
    const raceType = document.getElementById('raceTypeFilter').value;
    const distance = document.getElementById('distanceFilter').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    filteredRaces = raceData.filter(race => {
        if (province && race.province !== province) return false;
        if (raceType && race.type !== raceType) return false;
        if (distance && race.distance !== distance) return false;
        if (startDate && race.date < startDate) return false;
        if (endDate && race.date > endDate) return false;
        return true;
    });
    
    loadUpcomingRaces();
}

// Load upcoming races
function loadUpcomingRaces() {
    const upcoming = filteredRaces
        .filter(race => new Date(race.date) >= new Date())
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);
    
    upcomingRaces.innerHTML = upcoming.map(race => `
        <div class="race-card">
            <div class="race-header">
                <div class="race-title">${race.title}</div>
                <div class="race-status status-${race.statusColor}">${race.registrationStatus}</div>
            </div>
            <div class="race-details">
                <div class="race-detail">
                    <span class="icon">📅</span>
                    <span class="race-date">${race.date}</span>
                </div>
                <div class="race-detail">
                    <span class="icon">📍</span>
                    <span class="race-location">${race.location}</span>
                </div>
                <div class="race-detail">
                    <span class="icon">👥</span>
                    <span class="race-participants">${race.participants} participants</span>
                </div>
            </div>
            <div class="race-type-badge race-type-${race.type}">${race.type.toUpperCase()} RACE</div>
        </div>
    `).join('');
}

// Load news
function loadNews() {
    newsList.innerHTML = newsData.map(news => `
        <div class="news-item">
            <div class="news-date">${news.date}</div>
            <div class="news-title">${news.title}</div>
            <div class="news-content">${news.content}</div>
        </div>
    `).join('');
}

// Load registration data
function loadRegistrationData(tab = 'newly-open') {
    const data = registrationData[tab];
    registrationContent.innerHTML = data.map(item => `
        <div class="registration-item">
            <div class="registration-title">${item.title}</div>
            <div class="registration-date">${item.date}</div>
            <div class="registration-status status-${item.status}">${item.status.replace('-', ' ')}</div>
        </div>
    `).join('');
}

// Initialize tabs
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadRegistrationData(btn.dataset.tab);
        });
    });
}



// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
    });
}

// Search button functionality
document.querySelector('.search-btn').addEventListener('click', () => {
    const query = searchInput.value;
    if (query.trim()) {
        performSearch(query);
    }
});

// Enter key search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value;
        if (query.trim()) {
            performSearch(query);
        }
    }
});

