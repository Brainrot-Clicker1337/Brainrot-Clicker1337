// Game state
const gameState = {
    points: 0,
    pointsPerClick: 1,
    pointsPerSecond: 0,
    level: 1,
    upgrades: {},
    achievements: {},
    totalClicks: 0,
    totalPoints: 0,
    playTime: 0,
    lastUpdate: Date.now()
};

// Upgrade definitions
const upgrades = {
    manual: [
        {
            id: 'click_power_1',
            name: 'Stronger Fingers',
            description: 'Double your clicking power',
            baseCost: 10,
            costMultiplier: 2.5,
            maxLevel: 10,
            effect: (level) => Math.pow(2, level),
            type: 'multiplier'
        },
        {
            id: 'click_power_2',
            name: 'Brainrot Enhancement',
            description: 'Triple your clicking power',
            baseCost: 100,
            costMultiplier: 3,
            maxLevel: 10,
            effect: (level) => Math.pow(3, level),
            type: 'multiplier'
        },
        {
            id: 'click_combo',
            name: 'Click Combo',
            description: 'Chance for 10x points on click',
            baseCost: 500,
            costMultiplier: 4,
            maxLevel: 5,
            effect: (level) => level * 0.05, // 5% chance per level
            type: 'combo'
        },
        {
            id: 'critical_click',
            name: 'Critical Click',
            description: 'Chance for critical hits (50x points)',
            baseCost: 1000,
            costMultiplier: 5,
            maxLevel: 5,
            effect: (level) => level * 0.03, // 3% chance per level
            type: 'critical'
        }
    ],
    auto: [
        {
            id: 'auto_clicker_1',
            name: 'Brainrot Minion',
            description: 'Automatically generates 1 point per second',
            baseCost: 15,
            costMultiplier: 1.5,
            maxLevel: 100,
            effect: (level) => level,
            type: 'generator'
        },
        {
            id: 'auto_clicker_2',
            name: 'Brainrot Army',
            description: 'Automatically generates 5 points per second',
            baseCost: 100,
            costMultiplier: 1.8,
            maxLevel: 50,
            effect: (level) => level * 5,
            type: 'generator'
        },
        {
            id: 'auto_clicker_3',
            name: 'Brainrot Overlord',
            description: 'Automatically generates 25 points per second',
            baseCost: 1000,
            costMultiplier: 2,
            maxLevel: 25,
            effect: (level) => level * 25,
            type: 'generator'
        },
        {
            id: 'click_multiplier',
            name: 'Passive Brainrot',
            description: 'Multiplies all point generation by 2',
            baseCost: 5000,
            costMultiplier: 10,
            maxLevel: 10,
            effect: (level) => Math.pow(2, level),
            type: 'multiplier'
        }
    ],
    prestige: [
        {
            id: 'prestige_1',
            name: 'Brainrot Evolution',
            description: 'Unlock new brainrot forms and double all point generation',
            baseCost: 100000,
            costMultiplier: 100,
            maxLevel: 5,
            effect: (level) => Math.pow(2, level),
            type: 'prestige'
        },
        {
            id: 'prestige_2',
            name: 'Brainrot Ascension',
            description: 'Triple all point generation and unlock special abilities',
            baseCost: 1000000,
            costMultiplier: 1000,
            maxLevel: 3,
            effect: (level) => Math.pow(3, level),
            type: 'prestige'
        }
    ]
};

// Achievement definitions
const achievements = [
    {
        id: 'first_click',
        name: 'First Brainrot',
        description: 'Make your first click',
        condition: () => gameState.totalClicks >= 1,
        reward: 10
    },
    {
        id: 'click_100',
        name: 'Brainrot Enthusiast',
        description: 'Reach 100 clicks',
        condition: () => gameState.totalClicks >= 100,
        reward: 100
    },
    {
        id: 'click_1000',
        name: 'Brainrot Addict',
        description: 'Reach 1000 clicks',
        condition: () => gameState.totalClicks >= 1000,
        reward: 1000
    },
    {
        id: 'points_1000',
        name: 'Brainrot Collector',
        description: 'Collect 1000 Brainrot Points',
        condition: () => gameState.totalPoints >= 1000,
        reward: 1000
    },
    {
        id: 'points_10000',
        name: 'Brainrot Hoarder',
        description: 'Collect 10,000 Brainrot Points',
        condition: () => gameState.totalPoints >= 10000,
        reward: 10000
    },
    {
        id: 'points_100000',
        name: 'Brainrot Overlord',
        description: 'Collect 100,000 Brainrot Points',
        condition: () => gameState.totalPoints >= 100000,
        reward: 100000
    },
    {
        id: 'first_upgrade',
        name: 'Brainrot Enhancement',
        description: 'Purchase your first upgrade',
        condition: () => Object.keys(gameState.upgrades).length > 0,
        reward: 50
    },
    {
        id: 'all_manual',
        name: 'Manual Master',
        description: 'Purchase all manual upgrades',
        condition: () => upgrades.manual.every(upgrade => 
            gameState.upgrades[upgrade.id] && gameState.upgrades[upgrade.id].level >= upgrade.maxLevel
        ),
        reward: 5000
    },
    {
        id: 'all_auto',
        name: 'Automation Expert',
        description: 'Purchase all automatic upgrades',
        condition: () => upgrades.auto.every(upgrade => 
            gameState.upgrades[upgrade.id] && gameState.upgrades[upgrade.id].level >= upgrade.maxLevel
        ),
        reward: 10000
    },
    {
        id: 'level_10',
        name: 'Brainrot Novice',
        description: 'Reach level 10',
        condition: () => gameState.level >= 10,
        reward: 500
    },
    {
        id: 'level_25',
        name: 'Brainrot Adept',
        description: 'Reach level 25',
        condition: () => gameState.level >= 25,
        reward: 2500
    },
    {
        id: 'level_50',
        name: 'Brainrot Master',
        description: 'Reach level 50',
        condition: () => gameState.level >= 50,
        reward: 10000
    }
];

// Initialize the game
function initGame() {
    // Load saved game state
    loadGame();
    
    // Initialize upgrades
    initUpgrades();
    
    // Initialize achievements
    initAchievements();
    
    // Set up event listeners
    setupEventListeners();
    
    // Start game loop
    requestAnimationFrame(gameLoop);
    
    // Update UI
    updateUI();
}

// Initialize upgrades in game state
function initUpgrades() {
    // Initialize all upgrades with level 0
    for (const category in upgrades) {
        upgrades[category].forEach(upgrade => {
            if (!gameState.upgrades[upgrade.id]) {
                gameState.upgrades[upgrade.id] = {
                    level: 0,
                    effect: 0
                };
            }
        });
    }
}

// Initialize achievements in game state
function initAchievements() {
    achievements.forEach(achievement => {
        if (!gameState.achievements[achievement.id]) {
            gameState.achievements[achievement.id] = {
                unlocked: false,
                rewardClaimed: false
            };
        }
    });
}

// Set up event listeners
function setupEventListeners() {
    // Click on brainrot
    const brainrot = document.getElementById('brainrot');
    brainrot.addEventListener('click', handleClick);
    
    // Generate upgrade buttons
    generateUpgradeButtons();
    
    // Generate achievement list
    generateAchievementList();
}

// Handle click on brainrot
function handleClick(event) {
    // Play click sound
    playSound('click-sound');
    
    // Calculate points from click
    let pointsEarned = gameState.pointsPerClick;
    
    // Apply combo chance
    const comboUpgrade = gameState.upgrades['click_combo'];
    if (comboUpgrade && comboUpgrade.level > 0) {
        const comboChance = comboUpgrade.effect;
        if (Math.random() < comboChance) {
            pointsEarned *= 10;
            showClickEffect(event, 'COMBO! x10', '#ffd166');
        }
    }
    
    // Apply critical chance
    const criticalUpgrade = gameState.upgrades['critical_click'];
    if (criticalUpgrade && criticalUpgrade.level > 0) {
        const criticalChance = criticalUpgrade.effect;
        if (Math.random() < criticalChance) {
            pointsEarned *= 50;
            showClickEffect(event, 'CRITICAL! x50', '#ff6b6b');
        }
    }
    
    // Add points
    gameState.points += pointsEarned;
    gameState.totalPoints += pointsEarned;
    gameState.totalClicks++;
    
    // Show points earned
    showClickEffect(event, `+${Math.floor(pointsEarned)}`, '#4ecdc4');
    
    // Check for level up
    checkLevelUp();
    
    // Check achievements
    checkAchievements();
    
    // Update UI
    updateUI();
    
    // Save game
    saveGame();
}

// Show click effect
function showClickEffect(event, text, color) {
    const clickEffect = document.getElementById('click-effect');
    const clickNumber = document.createElement('div');
    clickNumber.className = 'click-number';
    clickNumber.textContent = text;
    clickNumber.style.color = color;
    
    // Position the effect at click location
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    clickNumber.style.left = `${x}px`;
    clickNumber.style.top = `${y}px`;
    
    clickEffect.appendChild(clickNumber);
    
    // Remove after animation
    setTimeout(() => {
        clickEffect.removeChild(clickNumber);
    }, 1000);
}

// Check for level up
function checkLevelUp() {
    const nextLevelCost = Math.pow(gameState.level, 2) * 100;
    if (gameState.totalPoints >= nextLevelCost) {
        gameState.level++;
        playSound('level-up-sound');
        
        // Add level up effect
        const brainrot = document.getElementById('brainrot');
        brainrot.classList.add('level-up');
        setTimeout(() => {
            brainrot.classList.remove('level-up');
        }, 1000);
        
        // Update brainrot image based on level
        updateBrainrotImage();
    }
}

// Update brainrot image based on level
function updateBrainrotImage() {
    const brainrotImg = document.getElementById('brainrot-img');
    const level = gameState.level;
    
    if (level >= 50) {
        brainrotImg.src = 'images/brainrot5.png';
    } else if (level >= 25) {
        brainrotImg.src = 'images/brainrot4.png';
    } else if (level >= 10) {
        brainrotImg.src = 'images/brainrot3.png';
    } else if (level >= 5) {
        brainrotImg.src = 'images/brainrot2.png';
    } else {
        brainrotImg.src = 'images/brainrot1.png';
    }
}

// Check achievements
function checkAchievements() {
    let newAchievement = false;
    
    achievements.forEach(achievement => {
        const achievementState = gameState.achievements[achievement.id];
        if (!achievementState.unlocked && achievement.condition()) {
            achievementState.unlocked = true;
            newAchievement = true;
            
            // Award points for achievement
            if (!achievementState.rewardClaimed) {
                gameState.points += achievement.reward;
                achievementState.rewardClaimed = true;
            }
            
            // Show achievement notification
            showAchievementNotification(achievement);
        }
    });
    
    if (newAchievement) {
        playSound('achievement-sound');
        generateAchievementList();
    }
}

// Show achievement notification
function showAchievementNotification(achievement) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div class="achievement-notification-content">
            <h3>Achievement Unlocked!</h3>
            <p>${achievement.name}</p>
            <p>${achievement.description}</p>
            <p>Reward: ${achievement.reward} Brainrot Points</p>
        </div>
    `;
    
    // Style the notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = 'rgba(0, 0, 0, 0.8)';
    notification.style.color = 'white';
    notification.style.padding = '15px';
    notification.style.borderRadius = '10px';
    notification.style.border = '2px solid #ffd166';
    notification.style.zIndex = '1000';
    notification.style.maxWidth = '300px';
    notification.style.animation = 'slideIn 0.5s ease-out';
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 5000);
}

// Generate upgrade buttons
function generateUpgradeButtons() {
    // Manual upgrades
    const manualUpgradesContainer = document.getElementById('manual-upgrades');
    manualUpgradesContainer.innerHTML = '';
    
    upgrades.manual.forEach(upgrade => {
        const upgradeElement = createUpgradeElement(upgrade);
        manualUpgradesContainer.appendChild(upgradeElement);
    });
    
    // Auto upgrades
    const autoUpgradesContainer = document.getElementById('auto-upgrades');
    autoUpgradesContainer.innerHTML = '';
    
    upgrades.auto.forEach(upgrade => {
        const upgradeElement = createUpgradeElement(upgrade);
        autoUpgradesContainer.appendChild(upgradeElement);
    });
    
    // Prestige upgrades
    const prestigeUpgradesContainer = document.getElementById('prestige-upgrades');
    prestigeUpgradesContainer.innerHTML = '';
    
    upgrades.prestige.forEach(upgrade => {
        const upgradeElement = createUpgradeElement(upgrade);
        prestigeUpgradesContainer.appendChild(upgradeElement);
    });
}

// Create upgrade element
function createUpgradeElement(upgrade) {
    const upgradeState = gameState.upgrades[upgrade.id];
    const level = upgradeState.level;
    const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, level));
    const maxLevel = upgrade.maxLevel || Infinity;
    const canAfford = gameState.points >= cost;
    const isMaxLevel = level >= maxLevel;
    
    const upgradeElement = document.createElement('div');
    upgradeElement.className = 'upgrade';
    
    if (level > 0) {
        upgradeElement.classList.add('purchased');
    }
    
    if (!canAfford || isMaxLevel) {
        upgradeElement.classList.add('unavailable');
    }
    
    upgradeElement.innerHTML = `
        <div class="upgrade-name">${upgrade.name} ${isMaxLevel ? '(MAX)' : `(Lvl ${level}/${maxLevel})`}</div>
        <div class="upgrade-description">${upgrade.description}</div>
        <div class="upgrade-cost">Cost: ${formatNumber(cost)} Brainrot Points</div>
        <div class="upgrade-level">Current Effect: ${formatNumber(calculateUpgradeEffect(upgrade))}</div>
    `;
    
    if (!isMaxLevel) {
        upgradeElement.addEventListener('click', () => purchaseUpgrade(upgrade));
    }
    
    return upgradeElement;
}

// Calculate upgrade effect
function calculateUpgradeEffect(upgrade) {
    const level = gameState.upgrades[upgrade.id].level;
    return upgrade.effect(level);
}

// Purchase upgrade
function purchaseUpgrade(upgrade) {
    const upgradeState = gameState.upgrades[upgrade.id];
    const level = upgradeState.level;
    const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, level));
    const maxLevel = upgrade.maxLevel || Infinity;
    
    if (level >= maxLevel) {
        return; // Already at max level
    }
    
    if (gameState.points >= cost) {
        // Deduct cost
        gameState.points -= cost;
        
        // Increase level
        upgradeState.level++;
        
        // Apply effect
        upgradeState.effect = calculateUpgradeEffect(upgrade);
        
        // Play upgrade sound
        playSound('upgrade-sound');
        
        // Recalculate points per click and per second
        recalculateStats();
        
        // Update UI
        updateUI();
        generateUpgradeButtons();
        
        // Save game
        saveGame();
    }
}

// Recalculate stats
function recalculateStats() {
    // Reset to base values
    gameState.pointsPerClick = 1;
    gameState.pointsPerSecond = 0;
    
    // Apply manual upgrades
    upgrades.manual.forEach(upgrade => {
        const upgradeState = gameState.upgrades[upgrade.id];
        if (upgradeState.level > 0) {
            if (upgrade.type === 'multiplier') {
                gameState.pointsPerClick *= upgradeState.effect;
            }
            // Combo and critical are handled in click function
        }
    });
    
    // Apply auto upgrades
    upgrades.auto.forEach(upgrade => {
        const upgradeState = gameState.upgrades[upgrade.id];
        if (upgradeState.level > 0) {
            if (upgrade.type === 'generator') {
                gameState.pointsPerSecond += upgradeState.effect;
            } else if (upgrade.type === 'multiplier') {
                gameState.pointsPerClick *= upgradeState.effect;
                gameState.pointsPerSecond *= upgradeState.effect;
            }
        }
    });
    
    // Apply prestige upgrades
    upgrades.prestige.forEach(upgrade => {
        const upgradeState = gameState.upgrades[upgrade.id];
        if (upgradeState.level > 0) {
            gameState.pointsPerClick *= upgradeState.effect;
            gameState.pointsPerSecond *= upgradeState.effect;
        }
    });
}

// Generate achievement list
function generateAchievementList() {
    const achievementsList = document.getElementById('achievements-list');
    achievementsList.innerHTML = '';
    
    achievements.forEach(achievement => {
        const achievementState = gameState.achievements[achievement.id];
        const achievementElement = document.createElement('div');
        achievementElement.className = 'achievement';
        
        if (!achievementState.unlocked) {
            achievementElement.classList.add('locked');
        }
        
        achievementElement.innerHTML = `
            <div class="achievement-icon">${achievementState.unlocked ? '✓' : '?'}</div>
            <div class="achievement-info">
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
                <div class="achievement-reward">Reward: ${formatNumber(achievement.reward)} Points</div>
            </div>
        `;
        
        achievementsList.appendChild(achievementElement);
    });
}

// Play sound
function playSound(soundId) {
    const sound = document.getElementById(soundId);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => {
            // Ignore errors (e.g., autoplay restrictions)
        });
    }
}

// Update UI
function updateUI() {
    document.getElementById('points').textContent = formatNumber(Math.floor(gameState.points));
    document.getElementById('points-per-click').textContent = formatNumber(gameState.pointsPerClick);
    document.getElementById('points-per-second').textContent = formatNumber(gameState.pointsPerSecond);
    document.getElementById('level').textContent = gameState.level;
}

// Format large numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + 'K';
    }
    return Math.floor(num).toString();
}

// Game loop
function gameLoop() {
    const now = Date.now();
    const deltaTime = (now - gameState.lastUpdate) / 1000; // Convert to seconds
    gameState.lastUpdate = now;
    
    // Add passive points
    if (gameState.pointsPerSecond > 0) {
        gameState.points += gameState.pointsPerSecond * deltaTime;
        gameState.totalPoints += gameState.pointsPerSecond * deltaTime;
        
        // Update play time
        gameState.playTime += deltaTime;
        
        // Check for level up
        checkLevelUp();
        
        // Check achievements
        checkAchievements();
        
        // Update UI
        updateUI();
        
        // Save game periodically
        if (Math.floor(gameState.playTime) % 10 === 0) {
            saveGame();
        }
    }
    
    requestAnimationFrame(gameLoop);
}

// Save game
function saveGame() {
    localStorage.setItem('brainrotClickerSave', JSON.stringify(gameState));
}

// Load game
function loadGame() {
    const save = localStorage.getItem('brainrotClickerSave');
    if (save) {
        const savedState = JSON.parse(save);
        Object.assign(gameState, savedState);
        
        // Recalculate stats after loading
        recalculateStats();
    }
}

// Reset game (for testing)
function resetGame() {
    if (confirm('Are you sure you want to reset your game? All progress will be lost!')) {
        localStorage.removeItem('brainrotClickerSave');
        location.reload();
    }
}

// Add reset button for testing
document.addEventListener('DOMContentLoaded', () => {
    // Add reset button (hidden by default, can be enabled for testing)
    const resetButton = document.createElement('button');
    resetButton.textContent = 'Reset Game';
    resetButton.style.position = 'fixed';
    resetButton.style.bottom = '10px';
    resetButton.style.right = '10px';
    resetButton.style.zIndex = '1000';
    resetButton.style.padding = '5px 10px';
    resetButton.style.background = '#ff6b6b';
    resetButton.style.color = 'white';
    resetButton.style.border = 'none';
    resetButton.style.borderRadius = '5px';
    resetButton.style.cursor = 'pointer';
    resetButton.style.display = 'none'; // Hidden by default
    
    resetButton.addEventListener('click', resetGame);
    document.body.appendChild(resetButton);
    
    // Initialize the game
    initGame();
});