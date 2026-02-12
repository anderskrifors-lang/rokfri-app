// ===== Rökfri App - Main JavaScript =====

// State
let userData = {
    quitDate: null,
    cigarettesPerDay: 10,
    pricePerPack: 75,
    quitReason: 'health',
    notificationsEnabled: true
};

// Health milestones (time in minutes)
const healthMilestones = [
    { minutes: 20, title: '20 minuter', description: 'Din puls börjar normaliseras' },
    { minutes: 480, title: '8 timmar', description: 'Syrenivåerna återhämtar sig, kolmonoxid halverad' },
    { minutes: 1440, title: '24 timmar', description: 'Kolmonoxid borta ur kroppen' },
    { minutes: 2880, title: '48 timmar', description: 'Lukt och smak börjar förbättras' },
    { minutes: 4320, title: '72 timmar', description: 'Andningen blir lättare, energin ökar' },
    { minutes: 20160, title: '2 veckor', description: 'Cirkulationen förbättras märkbart' },
    { minutes: 40320, title: '4 veckor', description: '5x mer sannolikt att förbli rökfri!' },
    { minutes: 129600, title: '3 månader', description: 'Lungfunktionen ökar med upp till 10%' },
    { minutes: 525600, title: '1 år', description: 'Risken för hjärtattack halverad!' },
    { minutes: 5256000, title: '10 år', description: 'Risken för lungcancer halverad' }
];

// Achievements
const achievements = [
    { id: 'first_hour', icon: '⏰', title: 'Första timmen', desc: '1 timme rökfri', minutes: 60 },
    { id: 'half_day', icon: '🌅', title: 'Halvdag', desc: '12 timmar rökfri', minutes: 720 },
    { id: 'first_day', icon: '🌟', title: 'Dag 1 avklarad!', desc: '24 timmar rökfri', minutes: 1440 },
    { id: 'three_days', icon: '💪', title: 'Tre dagar stark', desc: '72 timmar rökfri', minutes: 4320 },
    { id: 'one_week', icon: '🎯', title: 'En vecka!', desc: '7 dagar rökfri', minutes: 10080 },
    { id: 'two_weeks', icon: '🚀', title: 'Två veckor', desc: '14 dagar rökfri', minutes: 20160 },
    { id: 'three_weeks', icon: '🔥', title: 'Tre veckor', desc: '21 dagar rökfri', minutes: 30240 },
    { id: 'one_month', icon: '🏆', title: 'EN MÅNAD!', desc: '28 dagar - du klarade det!', minutes: 40320 },
    { id: 'fifty_saved', icon: '💰', title: 'Sparsam', desc: 'Sparat 50 kr', type: 'money', amount: 50 },
    { id: 'hundred_saved', icon: '💵', title: 'Hundralansen', desc: 'Sparat 100 kr', type: 'money', amount: 100 },
    { id: 'five_hundred', icon: '🤑', title: 'Femhundringen', desc: 'Sparat 500 kr', type: 'money', amount: 500 },
    { id: 'thousand', icon: '👑', title: 'Tusentaggaren', desc: 'Sparat 1000 kr', type: 'money', amount: 1000 },
    { id: 'hundred_cigs', icon: '🚭', title: 'Hundra undvikna', desc: '100 cigaretter', type: 'cigarettes', amount: 100 },
    { id: 'five_hundred_cigs', icon: '🎖️', title: 'Femhundra!', desc: '500 cigaretter undvikna', type: 'cigarettes', amount: 500 }
];

// Daily missions (28 days)
const dailyMissions = [
    { day: 1, title: 'Välkommen!', task: 'Skriv ner tre anledningar till varför du slutar röka. Ha dem tillgängliga när suget kommer.' },
    { day: 2, title: 'Rensa miljön', task: 'Ta bort askfat, tändare och allt som påminner om rökning från ditt hem.' },
    { day: 3, title: 'Hitta din trigger', task: 'Identifiera tre situationer som triggar dig att vilja röka. Planera alternativ.' },
    { day: 4, title: 'Vatten är din vän', task: 'Drick minst 8 glas vatten idag. Det hjälper kroppen att rensa ut gifter.' },
    { day: 5, title: 'Rörelse', task: 'Ta en 15-minuters promenad. Motion minskar sug och förbättrar humöret.' },
    { day: 6, title: 'Belöna dig själv', task: 'Köp något litet för pengarna du sparat på att inte röka.' },
    { day: 7, title: 'En vecka!', task: 'Fira! Du har klarat första veckan. Skriv hur du känner dig.' },
    { day: 8, title: 'Andning', task: 'Öva djupandning 5 minuter. In genom näsan, ut genom munnen.' },
    { day: 9, title: 'Stödnätverk', task: 'Berätta för någon du litar på att du slutat röka. Stöd hjälper!' },
    { day: 10, title: 'Hälsosam snacks', task: 'Ha morötter, äpplen eller tuggummi redo när suget kommer.' },
    { day: 11, title: 'Undvik triggers', task: 'Undvik en situation som normalt triggar rökning idag.' },
    { day: 12, title: 'Visualisera', task: 'Föreställ dig själv om ett år - frisk, fri, med mer pengar.' },
    { day: 13, title: 'Tacka din kropp', task: 'Notera en förbättring du känt - bättre andning? Smak? Energi?' },
    { day: 14, title: 'Två veckor!', task: 'Halvvägs! Din cirkulation har förbättrats märkbart.' },
    { day: 15, title: 'Ny rutin', task: 'Ersätt en gammal rökrutin med något nytt och positivt.' },
    { day: 16, title: 'Mindfulness', task: 'Testa en 5-minuters meditation eller mindfulness-övning.' },
    { day: 17, title: 'Aktivitet', task: 'Prova något aktivt - träning, dans, promenad, trädgård.' },
    { day: 18, title: 'Sparmålet', task: 'Räkna ut hur mycket du sparat. Planera något kul att göra med pengarna.' },
    { day: 19, title: 'Hantera stress', task: 'Hitta ett hälsosamt sätt att hantera stress som inte involverar rökning.' },
    { day: 20, title: 'Social situation', task: 'Klara av en social situation utan att röka. Du klarar det!' },
    { day: 21, title: 'Tre veckor!', task: 'Din hjärna börjar återhämta sig från nikotinberoendet.' },
    { day: 22, title: 'Framsteg', task: 'Titta tillbaka på din resa. Hur långt du har kommit!' },
    { day: 23, title: 'Framtiden', task: 'Sätt ett mål för vad du ska göra med pengarna du sparar nästa månad.' },
    { day: 24, title: 'Stolthet', task: 'Du är en icke-rökare nu. Säg det högt: "Jag röker inte."' },
    { day: 25, title: 'Inspiration', task: 'Läs andras framgångsberättelser. Du är en av dem!' },
    { day: 26, title: 'Snart i mål!', task: 'Planera hur du ska fira att du klarar 28 dagar.' },
    { day: 27, title: 'Reflektion', task: 'Vad har varit svårast? Vad har hjälpt mest? Skriv ner det.' },
    { day: 28, title: '🎉 DU KLARADE DET!', task: 'GRATTIS! 28 dagar rökfri. Du är 5x mer sannolik att förbli rökfri!' }
];

// Daily tips
const dailyTips = [
    '💡 När suget kommer - ta 10 djupa andetag. Suget går över inom 3-5 minuter.',
    '💡 Drick ett glas kallt vatten när du får sug. Det kan hjälpa att distrahera.',
    '💡 Tugga på en morot eller äpple - det håller munnen sysselsatt.',
    '💡 Gå en kort promenad. Motion frigör endorfiner och minskar stress.',
    '💡 Tänk på pengarna du sparar - varje dag utan cigaretter är pengar i fickan.',
    '💡 Undvik alkohol de första veckorna - det sänker hämningar.',
    '💡 Håll händerna sysselsatta - stress-boll, penna, telefon.',
    '💡 Berätta för vänner och familj om ditt beslut - stöd hjälper!',
    '💡 Nikotin-sug varar bara 3-5 minuter. Räkna ner tiden!',
    '💡 Belöna dig själv för varje dag du klarar.',
    '💡 Din kropp läker snabbare än du tror - efter 72 timmar är nikotinet ute.',
    '💡 Skriv ner varför du slutar och läs det när det blir svårt.',
    '💡 Koffein kan kännas starkare utan nikotin - dra ner på kaffet.',
    '💡 Sömnen kan vara störd första veckan - det är normalt och går över.',
    '💡 Hosta mer? Det är lungorna som rengör sig - ett bra tecken!'
];

// Craving tips
const cravingTips = [
    { icon: '🌬️', text: 'Ta 10 djupa andetag - in genom näsan, ut genom munnen' },
    { icon: '💧', text: 'Drick ett stort glas kallt vatten' },
    { icon: '🚶', text: 'Gå en kort promenad, även bara 5 minuter hjälper' },
    { icon: '🍎', text: 'Ät en frukt eller tuggummi' },
    { icon: '📱', text: 'Ring en vän eller familjemedlem' },
    { icon: '⏰', text: 'Påminn dig: suget går över inom 3-5 minuter' }
];

// Distraction activities
const distractionActivities = [
    { icon: '🎮', name: 'Spela spel' },
    { icon: '📚', name: 'Läs lite' },
    { icon: '🎵', name: 'Lyssna musik' },
    { icon: '🧘', name: 'Meditera' },
    { icon: '🚿', name: 'Ta en dusch' },
    { icon: '☕', name: 'Gör te' }
];

// Community stories (placeholder)
const communityStories = [
    { author: 'Maria, 42', days: 156, text: 'Efter 20 år lyckades jag äntligen! Det bästa beslutet jag tagit. Orken är tillbaka och jag kan leka med barnbarnen utan att flåsa.' },
    { author: 'Erik, 35', days: 89, text: 'Första veckan var tuff, men appen hjälpte mig hålla fokus. Nu springer jag 5 km varje morgon - något jag aldrig kunnat förut!' },
    { author: 'Anna, 28', days: 45, text: 'Jag har redan sparat över 3000 kr som ska gå till en resa. Motivationen att se pengarna växa är fantastisk.' },
    { author: 'Johan, 55', days: 365, text: 'Ett helt år! Min läkare är imponerad av hur mina lungvärden förbättrats. Det är aldrig för sent att sluta.' }
];

// ===== Utility Functions =====

function getMinutesSinceQuit() {
    if (!userData.quitDate) return 0;
    const now = new Date();
    const quit = new Date(userData.quitDate);
    return Math.max(0, Math.floor((now - quit) / 60000));
}

function formatTime(minutes) {
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    const mins = minutes % 60;
    return { days, hours, mins };
}

function calculateMoneySaved(minutes) {
    const cigarettesPerMinute = userData.cigarettesPerDay / 1440;
    const cigarettesAvoided = minutes * cigarettesPerMinute;
    const pricePerCigarette = userData.pricePerPack / 20;
    return Math.floor(cigarettesAvoided * pricePerCigarette);
}

function calculateCigarettesAvoided(minutes) {
    const cigarettesPerMinute = userData.cigarettesPerDay / 1440;
    return Math.floor(minutes * cigarettesPerMinute);
}

function calculateLifeRegained(cigarettesAvoided) {
    // Each cigarette shortens life by ~11 minutes
    return cigarettesAvoided * 11;
}

// ===== LocalStorage =====

function saveData() {
    localStorage.setItem('rokfri_userData', JSON.stringify(userData));
}

function loadData() {
    const saved = localStorage.getItem('rokfri_userData');
    if (saved) {
        userData = { ...userData, ...JSON.parse(saved) };
        return true;
    }
    return false;
}

// ===== Screen Management =====

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// ===== Render Functions =====

function renderHealthTimeline() {
    const container = document.getElementById('healthTimeline');
    const minutes = getMinutesSinceQuit();
    
    let html = '';
    healthMilestones.slice(0, 6).forEach(milestone => {
        const achieved = minutes >= milestone.minutes;
        html += `
            <div class="health-item ${achieved ? 'achieved' : 'upcoming'}">
                <div class="check">${achieved ? '✓' : '○'}</div>
                <div class="content">
                    <h3>${milestone.title}</h3>
                    <p>${milestone.description}</p>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function renderTodaysMission() {
    const container = document.getElementById('todaysMission');
    const minutes = getMinutesSinceQuit();
    const day = Math.min(28, Math.max(1, Math.ceil(minutes / 1440) || 1));
    const mission = dailyMissions[day - 1];
    
    container.innerHTML = `
        <h3>🎯 Dag ${day}: ${mission.title}</h3>
        <p>${mission.task}</p>
        <button onclick="completeMission()">Klar! ✓</button>
    `;
}

function renderDailyTip() {
    const container = document.getElementById('dailyTip');
    const tipIndex = new Date().getDate() % dailyTips.length;
    const tip = dailyTips[tipIndex];
    
    container.innerHTML = `
        <div class="tip-icon">💡</div>
        <p>${tip.replace('💡 ', '')}</p>
    `;
}

function renderAchievements() {
    const container = document.getElementById('achievementsGrid');
    const minutes = getMinutesSinceQuit();
    const moneySaved = calculateMoneySaved(minutes);
    const cigarettesAvoided = calculateCigarettesAvoided(minutes);
    
    let html = '';
    achievements.forEach(achievement => {
        let unlocked = false;
        
        if (achievement.type === 'money') {
            unlocked = moneySaved >= achievement.amount;
        } else if (achievement.type === 'cigarettes') {
            unlocked = cigarettesAvoided >= achievement.amount;
        } else {
            unlocked = minutes >= achievement.minutes;
        }
        
        html += `
            <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                <div class="badge">${achievement.icon}</div>
                <h3>${achievement.title}</h3>
                <p>${achievement.desc}</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function renderCravingTips() {
    const container = document.getElementById('cravingTips');
    let html = '';
    cravingTips.forEach(tip => {
        html += `
            <div class="tip-item">
                <span class="icon">${tip.icon}</span>
                <span>${tip.text}</span>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderActivities() {
    const container = document.getElementById('activities');
    let html = '';
    distractionActivities.forEach(activity => {
        html += `
            <div class="activity-item" onclick="selectActivity('${activity.name}')">
                <span class="icon">${activity.icon}</span>
                <span>${activity.name}</span>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderStories() {
    const container = document.getElementById('storiesList');
    let html = '';
    communityStories.forEach(story => {
        html += `
            <div class="story-card">
                <div class="story-header">
                    <span class="story-author">${story.author}</span>
                    <span class="story-days">${story.days} dagar rökfri</span>
                </div>
                <p class="story-text">"${story.text}"</p>
            </div>
        `;
    });
    container.innerHTML = html;
}

// ===== Update Dashboard =====

function updateDashboard() {
    const minutes = getMinutesSinceQuit();
    const time = formatTime(minutes);
    
    // Streak
    document.getElementById('streakDays').textContent = time.days;
    document.getElementById('streakTime').textContent = 
        `${time.hours}t ${time.mins}m sedan senaste cigaretten`;
    
    // Stats
    const moneySaved = calculateMoneySaved(minutes);
    const cigarettesAvoided = calculateCigarettesAvoided(minutes);
    const lifeRegained = calculateLifeRegained(cigarettesAvoided);
    
    document.getElementById('moneySaved').textContent = `${moneySaved} kr`;
    document.getElementById('cigarettesAvoided').textContent = cigarettesAvoided;
    document.getElementById('lifeRegained').textContent = lifeRegained;
    
    // Render dynamic content
    renderHealthTimeline();
    renderTodaysMission();
    renderDailyTip();
}

// ===== Event Handlers =====

function initEventListeners() {
    // Start button
    document.getElementById('startBtn').addEventListener('click', () => {
        showScreen('setup');
    });
    
    // Save setup
    document.getElementById('saveSetupBtn').addEventListener('click', () => {
        userData.cigarettesPerDay = parseInt(document.getElementById('cigarettesPerDay').value) || 10;
        userData.pricePerPack = parseInt(document.getElementById('pricePerPack').value) || 75;
        userData.quitDate = document.getElementById('quitDate').value || new Date().toISOString();
        userData.quitReason = document.getElementById('quitReason').value;
        
        saveData();
        showScreen('dashboard');
        updateDashboard();
        startTimer();
    });
    
    // Settings button
    document.getElementById('settingsBtn').addEventListener('click', () => {
        document.getElementById('editCigarettes').value = userData.cigarettesPerDay;
        document.getElementById('editPrice').value = userData.pricePerPack;
        showScreen('settings');
    });
    
    // Save settings
    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
        userData.cigarettesPerDay = parseInt(document.getElementById('editCigarettes').value) || 10;
        userData.pricePerPack = parseInt(document.getElementById('editPrice').value) || 75;
        saveData();
        showScreen('dashboard');
        updateDashboard();
    });
    
    // Reset
    document.getElementById('resetBtn').addEventListener('click', () => {
        if (confirm('Är du säker? All din data kommer att raderas.')) {
            localStorage.removeItem('rokfri_userData');
            location.reload();
        }
    });
    
    // Bottom nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tab = item.dataset.tab;
            
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            if (tab === 'home') {
                showScreen('dashboard');
                updateDashboard();
            } else if (tab === 'achievements') {
                renderAchievements();
                showScreen('achievements');
            } else if (tab === 'cravings') {
                renderCravingTips();
                renderActivities();
                showScreen('cravings');
            } else if (tab === 'community') {
                renderStories();
                showScreen('community');
            }
        });
    });
    
    // Back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showScreen('dashboard');
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            document.querySelector('.nav-item[data-tab="home"]').classList.add('active');
        });
    });
    
    // Craving timer
    document.getElementById('startCravingTimer').addEventListener('click', startCravingTimer);
}

// ===== Timer =====

let timerInterval;

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateDashboard, 60000); // Update every minute
}

function startCravingTimer() {
    const countdown = document.getElementById('cravingCountdown');
    const timeDisplay = countdown.querySelector('.countdown-time');
    countdown.classList.remove('hidden');
    
    let seconds = 300; // 5 minutes
    
    const timer = setInterval(() => {
        seconds--;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timeDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        
        if (seconds <= 0) {
            clearInterval(timer);
            timeDisplay.textContent = '🎉 Du klarade det!';
            setTimeout(() => {
                countdown.classList.add('hidden');
            }, 3000);
        }
    }, 1000);
}

function completeMission() {
    alert('Bra jobbat! 🎉 Fortsätt så!');
}

function selectActivity(name) {
    alert(`Bra val! Njut av att ${name.toLowerCase()}. Suget går snart över! 💪`);
}

// ===== Notifications =====

async function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
    }
}

// ===== Service Worker =====

async function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        try {
            await navigator.serviceWorker.register('sw.js');
            console.log('Service Worker registered');
        } catch (error) {
            console.log('Service Worker registration failed:', error);
        }
    }
}

// ===== Init =====

function init() {
    // Set default quit date to today
    document.getElementById('quitDate').value = new Date().toISOString().split('T')[0];
    
    // Load saved data
    const hasData = loadData();
    
    if (hasData && userData.quitDate) {
        showScreen('dashboard');
        updateDashboard();
        startTimer();
    } else {
        showScreen('onboarding');
    }
    
    // Init event listeners
    initEventListeners();
    
    // Register service worker
    registerServiceWorker();
    
    // Request notification permission
    requestNotificationPermission();
}

// Start app
document.addEventListener('DOMContentLoaded', init);
