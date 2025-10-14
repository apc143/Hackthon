const API_BASE = '/api';
let userProfile = {};
let ALL_ROLES = []; // Will store predefined + custom roles
let ALL_SKILLS = []; // Will store predefined + custom skills
let ALL_GOALS = []; // Will store predefined + custom goals
let selectedSkills = []; // Will store selected skills

// Load all available data from the server
async function loadAllData() {
    try {
        // Load roles
        const rolesResponse = await fetch(`${API_BASE}/custom-roles/all/roles`);
        const rolesData = await rolesResponse.json();
        if (rolesData.success) {
            ALL_ROLES = rolesData.items;
            console.log(`📋 Loaded ${rolesData.stats.totalCount} roles`);
        }

        // Load skills
        const skillsResponse = await fetch(`${API_BASE}/custom-roles/all/skills`);
        const skillsData = await skillsResponse.json();
        if (skillsData.success) {
            ALL_SKILLS = skillsData.items;
            console.log(`🎯 Loaded ${skillsData.stats.totalCount} skills`);
        }

        // Load goals
        const goalsResponse = await fetch(`${API_BASE}/custom-roles/all/goals`);
        const goalsData = await goalsResponse.json();
        if (goalsData.success) {
            ALL_GOALS = goalsData.items;
            console.log(`🎯 Loaded ${goalsData.stats.totalCount} goals`);
        }

    } catch (error) {
        console.error('Error loading data:', error);
        // Use fallback data
        ALL_ROLES = FALLBACK_ROLES;
        ALL_SKILLS = FALLBACK_SKILLS;
        ALL_GOALS = FALLBACK_GOALS;
    }
}

// Load all available roles from the server (legacy function)
async function loadAllRoles() {
    try {
        const response = await fetch(`${API_BASE}/custom-roles/all`);
        const data = await response.json();
        
        if (data.success) {
            ALL_ROLES = data.roles;
            console.log(`📋 Loaded ${data.stats.totalCount} roles (${data.stats.predefinedCount} predefined + ${data.stats.customCount} custom)`);
        } else {
            console.warn('Failed to load roles, using fallback list');
            ALL_ROLES = FALLBACK_ROLES;
        }
    } catch (error) {
        console.error('Error loading roles:', error);
        ALL_ROLES = FALLBACK_ROLES;
    }
}

// Fallback data (in case server is not available)
const FALLBACK_ROLES = [
    "Backend Developer", "Frontend Developer", "Full Stack Developer",
    "Data Scientist", "DevOps Engineer", "Software Engineer",
    "Product Manager", "UI/UX Designer", "Machine Learning Engineer",
    "Cloud Architect", "Cybersecurity Analyst", "Mobile Developer",
    "QA Engineer", "Database Administrator", "Site Reliability Engineer",
    "Tech Lead", "Engineering Manager", "Solution Architect",
    "Platform Engineer", "AI Engineer", "Blockchain Developer"
];

const FALLBACK_SKILLS = [
    "JavaScript", "Python", "Java", "React", "Node.js", "SQL",
    "AWS", "Docker", "Git", "HTML", "CSS", "MongoDB",
    "Kubernetes", "TypeScript", "Angular", "Vue.js", "PostgreSQL",
    "Redis", "Elasticsearch", "Jenkins", "Terraform", "GraphQL",
    "Machine Learning", "TensorFlow", "PyTorch", "Spring Boot",
    "C#", ".NET", "Go", "Rust", "Swift", "Kotlin"
];

const FALLBACK_GOALS = [
    "Become a Senior Developer", "Transition to Management", "Learn Machine Learning",
    "Get Remote Work", "Increase Salary", "Change Career Path",
    "Become a Tech Lead", "Start My Own Company", "Master Cloud Technologies",
    "Become a DevOps Engineer", "Switch to Data Science", "Learn AI and ML",
    "Become a Solution Architect", "Get Promoted", "Build a Personal Brand",
    "Become an Independent Consultant", "Lead a Development Team",
    "Master Cybersecurity", "Become a Cloud Architect", "Learn Blockchain Development"
];

// Save a new custom item to the server
async function saveCustomItem(itemName, type) {
    try {
        const response = await fetch(`${API_BASE}/custom-roles/save`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ itemName: itemName, type: type })
        });

        const data = await response.json();
        
        if (data.success) {
            console.log(`💾 ${data.message}: "${itemName}"`);
            // Reload all data to include the new item
            await loadAllData();
            return true;
        } else {
            console.warn(`Failed to save custom ${type.slice(0, -1)}:`, data.message);
            return false;
        }
    } catch (error) {
        console.error(`Error saving custom ${type.slice(0, -1)}:`, error);
        return false;
    }
}

// Legacy function for backward compatibility
async function saveCustomRole(roleName) {
    return await saveCustomItem(roleName, 'roles');
}

// Initialize role search functionality
async function initializeRoleSearch() {
    // Load all available roles first
    await loadAllRoles();
    
    const roleInput = document.getElementById('currentRole');
    const roleDropdown = document.getElementById('roleDropdown');
    let selectedIndex = -1;

    // Show dropdown on focus or input
    roleInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        showFilteredRoles(query);
        selectedIndex = -1;
    });

    roleInput.addEventListener('focus', function() {
        showFilteredRoles(this.value.toLowerCase());
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.role-search-container')) {
            roleDropdown.classList.remove('show');
        }
    });

    // Handle keyboard navigation
    roleInput.addEventListener('keydown', function(e) {
        const options = roleDropdown.querySelectorAll('.role-option');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, options.length - 1);
            updateSelection(options);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateSelection(options);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && options[selectedIndex]) {
                selectRole(options[selectedIndex].textContent);
            }
        } else if (e.key === 'Escape') {
            roleDropdown.classList.remove('show');
            selectedIndex = -1;
        }
    });

    async function showFilteredRoles(query) {
        let filteredRoles = ALL_ROLES.filter(role => 
            role.toLowerCase().includes(query)
        );

        // If no matches found and user has typed something, show option to use their input
        if (filteredRoles.length === 0 && query.trim().length > 0) {
            roleDropdown.innerHTML = `
                <div class="role-option" data-role="${roleInput.value}">
                    ✨ Add "${roleInput.value}" as new role
                </div>
                <div class="no-results">This will be saved for future searches</div>
            `;
        } else if (filteredRoles.length > 0) {
            roleDropdown.innerHTML = filteredRoles.slice(0, 10).map(role =>
                `<div class="role-option" data-role="${role}">${role}</div>`
            ).join('');
        } else {
            roleDropdown.innerHTML = '<div class="no-results">Start typing to search roles...</div>';
        }

        // Add event listeners to role options
        roleDropdown.querySelectorAll('.role-option').forEach(option => {
            option.addEventListener('click', function() {
                const role = this.getAttribute('data-role');
                if (role) {
                    selectRole(role);
                }
            });
        });

        roleDropdown.classList.add('show');
    }

    function updateSelection(options) {
        options.forEach((option, index) => {
            option.classList.toggle('highlighted', index === selectedIndex);
        });
    }

    // Global function to select a role
    window.selectRole = async function(role) {
        const cleanRole = role.trim();
        roleInput.value = cleanRole;
        roleDropdown.classList.remove('show');
        selectedIndex = -1;

        // Check if this is a new custom role (not in ALL_ROLES)
        const roleExists = ALL_ROLES.some(existingRole => 
            existingRole.toLowerCase() === cleanRole.toLowerCase()
        );

        // If it's a new role, save it to the server
        if (!roleExists && cleanRole.length >= 2) {
            const saved = await saveCustomRole(cleanRole);
            if (saved) {
                // Show a subtle notification
                showNotification(`✅ Added "${cleanRole}" to role database`);
            }
        }
    };
}

// Initialize multiselect skills functionality
function initializeSkillsMultiselect() {
    const skillsInput = document.getElementById('skills');
    const skillsDropdown = document.getElementById('skillsDropdown');
    const selectedSkillsContainer = document.getElementById('selectedSkills');
    let selectedIndex = -1;

    // Show dropdown on focus or input
    skillsInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        showFilteredSkills(query);
        selectedIndex = -1;
    });

    skillsInput.addEventListener('focus', function() {
        showFilteredSkills(this.value.toLowerCase());
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.multiselect-container')) {
            skillsDropdown.classList.remove('show');
        }
    });

    // Handle keyboard navigation
    skillsInput.addEventListener('keydown', function(e) {
        const options = skillsDropdown.querySelectorAll('.skill-option');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, options.length - 1);
            updateSkillSelection(options);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateSkillSelection(options);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && options[selectedIndex]) {
                const skillName = options[selectedIndex].querySelector('.skill-name').textContent;
                selectSkill(skillName);
            }
        } else if (e.key === 'Escape') {
            skillsDropdown.classList.remove('show');
            selectedIndex = -1;
        } else if (e.key === 'Backspace' && this.value === '') {
            // Remove last skill if input is empty and backspace is pressed
            if (selectedSkills.length > 0) {
                removeSkill(selectedSkills[selectedSkills.length - 1]);
            }
        }
    });

    function showFilteredSkills(query) {
        let filteredSkills = ALL_SKILLS.filter(skill => 
            skill.toLowerCase().includes(query) && 
            !selectedSkills.includes(skill)
        );

        let html = '';

        // Show filtered skills
        if (filteredSkills.length > 0) {
            html += filteredSkills.slice(0, 8).map(skill => `
                <div class="skill-option" data-skill="${skill}">
                    <span class="skill-name">${skill}</span>
                </div>
            `).join('');
        }

        // If no matches found and user has typed something, show option to add new skill
        if (filteredSkills.length === 0 && query.trim().length > 0) {
            html += `
                <div class="skill-option" data-skill="${skillsInput.value}">
                    <span class="skill-name">${skillsInput.value}</span>
                    <span class="add-new-indicator">✨ ADD NEW</span>
                </div>
            `;
        }

        if (!html) {
            html = '<div class="no-results">Start typing to search skills...</div>';
        }

        skillsDropdown.innerHTML = html;
        
        // Add event listeners to skill options
        skillsDropdown.querySelectorAll('.skill-option').forEach(option => {
            option.addEventListener('click', function() {
                const skill = this.getAttribute('data-skill');
                if (skill) {
                    selectSkill(skill);
                }
            });
        });
        
        skillsDropdown.classList.add('show');
    }

    function updateSkillSelection(options) {
        options.forEach((option, index) => {
            option.classList.toggle('highlighted', index === selectedIndex);
        });
    }

    // Global function to select a skill
    window.selectSkill = async function(skill) {
        const cleanSkill = skill.trim();
        
        if (!cleanSkill || selectedSkills.includes(cleanSkill)) {
            return;
        }

        // Check if this is a new custom skill
        const skillExists = ALL_SKILLS.some(existingSkill => 
            existingSkill.toLowerCase() === cleanSkill.toLowerCase()
        );

        // If it's a new skill, save it to the server
        if (!skillExists && cleanSkill.length >= 2) {
            const saved = await saveCustomItem(cleanSkill, 'skills');
            if (saved) {
                showNotification(`✅ Added "${cleanSkill}" to skills database`);
            }
        }

        // Add to selected skills
        selectedSkills.push(cleanSkill);
        updateSelectedSkillsDisplay();
        
        // Clear input and hide dropdown
        skillsInput.value = '';
        skillsDropdown.classList.remove('show');
    };

    function updateSelectedSkillsDisplay() {
        selectedSkillsContainer.innerHTML = selectedSkills.map(skill => `
            <div class="skill-tag">
                ${skill}
                <span class="remove" data-skill="${skill}">×</span>
            </div>
        `).join('');
        
        // Add event listeners to remove buttons
        selectedSkillsContainer.querySelectorAll('.remove').forEach(removeBtn => {
            removeBtn.addEventListener('click', function() {
                const skill = this.getAttribute('data-skill');
                if (skill) {
                    removeSkill(skill);
                }
            });
        });
    }

    // Global function to remove a skill
    window.removeSkill = function(skill) {
        selectedSkills = selectedSkills.filter(s => s !== skill);
        updateSelectedSkillsDisplay();
    };
}

// Initialize goals dropdown functionality
function initializeGoalsDropdown() {
    const goalsInput = document.getElementById('careerGoals');
    const goalsDropdown = document.getElementById('goalsDropdown');
    let selectedIndex = -1;

    // Show dropdown on focus or input
    goalsInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        showFilteredGoals(query);
        selectedIndex = -1;
    });

    goalsInput.addEventListener('focus', function() {
        showFilteredGoals(this.value.toLowerCase());
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown-container')) {
            goalsDropdown.classList.remove('show');
        }
    });

    // Handle keyboard navigation
    goalsInput.addEventListener('keydown', function(e) {
        const options = goalsDropdown.querySelectorAll('.goal-option');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, options.length - 1);
            updateGoalSelection(options);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateGoalSelection(options);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && options[selectedIndex]) {
                selectGoal(options[selectedIndex].textContent);
            }
        } else if (e.key === 'Escape') {
            goalsDropdown.classList.remove('show');
            selectedIndex = -1;
        }
    });

    async function showFilteredGoals(query) {
        let filteredGoals = ALL_GOALS.filter(goal => 
            goal.toLowerCase().includes(query)
        );

        // If no matches found and user has typed something, show option to use their input
        if (filteredGoals.length === 0 && query.trim().length > 0) {
            goalsDropdown.innerHTML = `
                <div class="goal-option" data-goal="${goalsInput.value}">
                    ✨ Add "${goalsInput.value}" as new goal
                </div>
                <div class="no-results">This will be saved for future searches</div>
            `;
        } else if (filteredGoals.length > 0) {
            goalsDropdown.innerHTML = filteredGoals.slice(0, 10).map(goal =>
                `<div class="goal-option" data-goal="${goal}">${goal}</div>`
            ).join('');
        } else {
            goalsDropdown.innerHTML = '<div class="no-results">Start typing to search career goals...</div>';
        }

        // Add event listeners to goal options
        goalsDropdown.querySelectorAll('.goal-option').forEach(option => {
            option.addEventListener('click', function() {
                const goal = this.getAttribute('data-goal');
                if (goal) {
                    selectGoal(goal);
                }
            });
        });

        goalsDropdown.classList.add('show');
    }

    function updateGoalSelection(options) {
        options.forEach((option, index) => {
            option.classList.toggle('highlighted', index === selectedIndex);
        });
    }

    // Global function to select a goal
    window.selectGoal = async function(goal) {
        const cleanGoal = goal.trim();
        goalsInput.value = cleanGoal;
        goalsDropdown.classList.remove('show');
        selectedIndex = -1;

        // Check if this is a new custom goal
        const goalExists = ALL_GOALS.some(existingGoal => 
            existingGoal.toLowerCase() === cleanGoal.toLowerCase()
        );

        // If it's a new goal, save it to the server
        if (!goalExists && cleanGoal.length >= 2) {
            const saved = await saveCustomItem(cleanGoal, 'goals');
            if (saved) {
                showNotification(`✅ Added "${cleanGoal}" to goals database`);
            }
        }
    };
}

// Show notification helper
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-size: 14px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Profile form submission
document.getElementById('profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const currentRole = formData.get('currentRole');
    const experience = formData.get('experience');
    const careerGoals = formData.get('careerGoals');
    
    // Basic validation
    if (!currentRole || !currentRole.trim()) {
        alert('Please enter your current role');
        return;
    }
    
    if (!experience || isNaN(parseInt(experience))) {
        alert('Please enter your years of experience');
        return;
    }
    
    userProfile = {
        currentRole: currentRole.trim(),
        experience: parseInt(experience),
        skills: selectedSkills, // Use the selected skills array
        currentSkills: selectedSkills, // For backward compatibility
        careerGoals: careerGoals ? careerGoals.trim() : ''
    };

    await analyzeCareer();
});

// Analyze career progression
async function analyzeCareer() {
    showLoading('Analyzing your career progression...');
    
    try {
        const response = await fetch(`${API_BASE}/career/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userProfile)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        displayCareerAnalysis(data);
    } catch (error) {
        showError('Failed to analyze career. Please check your connection and try again.');
        console.error('Career analysis error:', error);
    }
}

// Get AI skills recommendations
async function getAISkillsRecommendations() {
    if (!userProfile.currentRole) {
        alert('Please fill out your profile first!');
        return;
    }

    showLoading('Getting AI skills recommendations...');
    
    try {
        const response = await fetch(`${API_BASE}/ai-skills/recommendations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userProfile)
        });

        const data = await response.json();
        displayAISkillsRecommendations(data);
    } catch (error) {
        showError('Failed to get AI skills recommendations.');
        console.error('AI skills error:', error);
    }
}

// Analyze skills gap
async function analyzeSkillsGap() {
    if (!userProfile.currentRole) {
        alert('Please fill out your profile first!');
        return;
    }

    const targetRole = prompt('What role do you want to transition to?');
    if (!targetRole) return;

    showLoading('Analyzing skills gap...');
    
    try {
        const response = await fetch(`${API_BASE}/career/skills-gap`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                currentSkills: userProfile.skills,
                targetRole: targetRole,
                userProfile: userProfile
            })
        });

        const data = await response.json();
        displaySkillsGapAnalysis(data);
    } catch (error) {
        showError('Failed to analyze skills gap.');
        console.error('Skills gap error:', error);
    }
}

// Get market trends
async function getMarketTrends() {
    if (!userProfile.currentRole) {
        alert('Please fill out your profile first!');
        return;
    }

    showLoading('Getting market trends...');
    
    try {
        const response = await fetch(`${API_BASE}/career/market-trends?role=${encodeURIComponent(userProfile.currentRole)}`);
        const data = await response.json();
        displayMarketTrends(data);
    } catch (error) {
        showError('Failed to get market trends.');
        console.error('Market trends error:', error);
    }
}

// Show AI quick wins
async function showQuickWins() {
    if (!userProfile.currentRole) {
        alert('Please fill out your profile first!');
        return;
    }

    showLoading('Getting AI quick wins...');
    
    try {
        const response = await fetch(`${API_BASE}/ai-skills/quick-wins?role=${encodeURIComponent(userProfile.currentRole)}`);
        const data = await response.json();
        displayQuickWins(data);
    } catch (error) {
        showError('Failed to get quick wins.');
        console.error('Quick wins error:', error);
    }
}

// Chat functionality
async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message to chat
    addChatMessage('user', message);
    input.value = '';

    try {
        const response = await fetch(`${API_BASE}/chat/career-advice`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: message,
                userProfile: userProfile
            })
        });

        const data = await response.json();
        addChatMessage('assistant', data.response);
    } catch (error) {
        addChatMessage('assistant', 'Sorry, I encountered an error. Please try again.');
        console.error('Chat error:', error);
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addChatMessage(role, message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.innerHTML = `<strong>${role === 'user' ? 'You' : 'AI Coach'}:</strong> ${message}`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Display functions
function showLoading(message) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');
    
    resultsContent.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>${message}</p>
        </div>
    `;
    
    resultsSection.classList.add('show');
}

function showError(message) {
    const resultsContent = document.getElementById('resultsContent');
    resultsContent.innerHTML = `
        <div style="text-align: center; color: #e74c3c; padding: 20px;">
            <h3>❌ Error</h3>
            <p>${message}</p>
        </div>
    `;
}

function displayCareerAnalysis(data) {
    const resultsContent = document.getElementById('resultsContent');
    
    // Check if we have a structured response or text response
    let analysisText;
    if (data.analysis && typeof data.analysis === 'string') {
        analysisText = data.analysis;
    } else if (data.response && typeof data.response === 'string') {
        analysisText = data.response;
    } else if (typeof data === 'string') {
        analysisText = data;
    } else {
        // Fallback for structured data
        displayStructuredCareerAnalysis(data);
        return;
    }
    
    // Parse and format the text response
    const formattedAnalysis = formatAnalysisText(analysisText);
    
    resultsContent.innerHTML = `
        <h3>🎯 Career Analysis for ${userProfile.currentRole}</h3>
        <div class="analysis-content">
            ${formattedAnalysis}
        </div>
    `;
}

function formatAnalysisText(text) {
    // Split text into sections and format
    let formattedHtml = '';
    
    // Split by double asterisks (bold markers) and other patterns
    const sections = text.split(/\*\*([^*]+)\*\*/g);
    
    let currentHtml = '';
    for (let i = 0; i < sections.length; i++) {
        if (i % 2 === 0) {
            // Regular text
            currentHtml += sections[i];
        } else {
            // Bold text - make it a section header
            const header = sections[i].trim();
            if (header) {
                // Close previous section if any
                if (currentHtml.trim()) {
                    formattedHtml += `<div class="recommendation-card">${formatTextContent(currentHtml)}</div>`;
                }
                // Start new section
                formattedHtml += `<div class="recommendation-card"><h4>${getEmojiForSection(header)} ${header}</h4>`;
                currentHtml = '';
            }
        }
    }
    
    // Add remaining content
    if (currentHtml.trim()) {
        formattedHtml += formatTextContent(currentHtml) + '</div>';
    } else if (formattedHtml && !formattedHtml.endsWith('</div>')) {
        formattedHtml += '</div>';
    }
    
    // If no sections were found, format as single block
    if (!formattedHtml) {
        formattedHtml = `<div class="recommendation-card">${formatTextContent(text)}</div>`;
    }
    
    return formattedHtml;
}

function formatTextContent(text) {
    // Clean up the text and add formatting
    return text
        .replace(/\n\s*\n/g, '</p><p>') // Double line breaks become paragraph breaks
        .replace(/\n\s*\*/g, '</li><li>') // Bullet points
        .replace(/^\s*\*/gm, '<li>') // Start bullet points
        .replace(/\n/g, '<br>') // Single line breaks
        .replace(/(<li>.*?)(<br>)/g, '$1</li>') // Close list items
        .replace(/(<li>.*?)(<\/p>)/g, '$1</li>') // Close list items before paragraphs
        .replace(/^([^<])/, '<p>$1') // Start with paragraph if no HTML
        .replace(/([^>])$/, '$1</p>') // End with paragraph if no HTML
        .replace(/<li>/g, '<ul><li>') // Start unordered lists
        .replace(/<\/li>(?!.*<li>)/g, '</li></ul>') // Close unordered lists
        .replace(/<\/ul>\s*<ul>/g, '') // Merge consecutive lists
        .trim();
}

function getEmojiForSection(header) {
    const headerLower = header.toLowerCase();
    if (headerLower.includes('skill')) return '📚';
    if (headerLower.includes('action') || headerLower.includes('step')) return '🚀';
    if (headerLower.includes('learn') || headerLower.includes('path') || headerLower.includes('phase')) return '📖';
    if (headerLower.includes('resource')) return '🔗';
    if (headerLower.includes('timeline') || headerLower.includes('time')) return '⏱️';
    if (headerLower.includes('gap') || headerLower.includes('analysis')) return '📊';
    if (headerLower.includes('recommendation')) return '💡';
    if (headerLower.includes('quick win') || headerLower.includes('immediate')) return '⚡';
    if (headerLower.includes('soft skill') || headerLower.includes('leadership')) return '🤝';
    if (headerLower.includes('ai') || headerLower.includes('ml')) return '🤖';
    return '📌';
}

function displayStructuredCareerAnalysis(data) {
    const resultsContent = document.getElementById('resultsContent');
    const analysis = data.analysis;
    
    resultsContent.innerHTML = `
        <h3>🎯 Career Analysis for ${userProfile.currentRole}</h3>
        
        <div class="recommendation-card">
            <h4>📊 Current Role Analysis</h4>
            <p><strong>Market Demand:</strong> ${analysis.currentRoleAnalysis?.marketDemand || 'Good'}</p>
            <p><strong>Growth Projection:</strong> ${analysis.currentRoleAnalysis?.growthProjection || 'Positive'}</p>
            <p><strong>Average Salary:</strong> ₹${analysis.currentRoleAnalysis?.avgSalary?.toLocaleString('en-IN') || 'N/A'}</p>
        </div>

        <div class="recommendation-card">
            <h4>🚀 Next Steps</h4>
            <ul>
                ${analysis.actionPlan?.immediate?.map(action => `<li>${action}</li>`).join('') || '<li>Continue developing current skills</li>'}
            </ul>
        </div>

        <div class="recommendation-card">
            <h4>📚 Recommended Skills</h4>
            <div class="skills-tags">
                ${analysis.skillAnalysis?.recommendedSkills?.slice(0, 8).map(skill => 
                    `<span class="skill-tag">${skill.name || skill}</span>`
                ).join('') || '<span class="skill-tag">Continue learning</span>'}
            </div>
        </div>
    `;
}

function displayAISkillsRecommendations(data) {
    const resultsContent = document.getElementById('resultsContent');
    
    // Handle both structured and text responses
    let content;
    if (data.recommendations && typeof data.recommendations === 'object') {
        // Structured response
        const recommendations = data.recommendations;
        content = `
            <h3>🧠 AI Skills Recommendations</h3>
            
            <div class="recommendation-card">
                <h4>⭐ Quick Wins (Start This Week)</h4>
                <ul>
                    ${recommendations.quickWins?.slice(0, 3).map(win => `<li>${win}</li>`).join('') || '<li>Explore AI tools for your role</li>'}
                </ul>
            </div>

            <div class="recommendation-card">
                <h4>📈 Priority Skills</h4>
                <div class="skills-tags">
                    ${recommendations.recommendedSkills?.slice(0, 6).map(skill => 
                        `<span class="skill-tag">${skill.name} (${skill.timeToLearn || '2-3 months'})</span>`
                    ).join('') || '<span class="skill-tag">Python for AI</span>'}
                </div>
            </div>

            <div class="recommendation-card">
                <h4>🎯 AI Readiness Level</h4>
                <p><strong>Current Level:</strong> ${recommendations.aiReadinessLevel || 'Beginner'}</p>
                <p><strong>Recommendation:</strong> ${
                    recommendations.aiReadinessLevel === 'Novice' ? 'Start with AI productivity tools' :
                    recommendations.aiReadinessLevel === 'Beginner' ? 'Focus on practical AI skills' :
                    'Advance to specialized AI expertise'
                }</p>
            </div>
        `;
    } else {
        // Text response
        const responseText = data.recommendations || data.response || data;
        content = `
            <h3>🧠 AI Skills Recommendations</h3>
            <div class="analysis-content">
                ${formatAnalysisText(responseText)}
            </div>
        `;
    }
    
    resultsContent.innerHTML = content;
}

function displaySkillsGapAnalysis(data) {
    const resultsContent = document.getElementById('resultsContent');
    
    // Handle both structured and text responses
    let content;
    if (data.skillsGap && typeof data.skillsGap === 'object') {
        // Structured response
        const skillsGap = data.skillsGap;
        content = `
            <h3>📊 Skills Gap Analysis</h3>
            
            <div class="recommendation-card">
                <h4>🎯 Target Role: ${skillsGap.targetRole}</h4>
                <p><strong>Current Skills:</strong></p>
                <div class="skills-tags">
                    ${skillsGap.currentSkills?.map(skill => 
                        `<span class="skill-tag">${skill}</span>`
                    ).join('') || ''}
                </div>
            </div>

            <div class="recommendation-card">
                <h4>📚 Skills to Develop</h4>
                <div class="skills-tags">
                    ${skillsGap.structuredRecommendations?.recommended?.slice(0, 6).map(skill => 
                        `<span class="skill-tag">${skill.name} (${skill.priority} priority)</span>`
                    ).join('') || '<span class="skill-tag">Check AI analysis below</span>'}
                </div>
            </div>

            <div class="recommendation-card">
                <h4>🤖 AI Analysis</h4>
                <p>${skillsGap.aiAnalysis || 'Analysis not available'}</p>
            </div>
        `;
    } else {
        // Text response
        const responseText = data.skillsGap || data.response || data;
        content = `
            <h3>📊 Skills Gap Analysis</h3>
            <div class="analysis-content">
                ${formatAnalysisText(responseText)}
            </div>
        `;
    }
    
    resultsContent.innerHTML = content;
}

function displayMarketTrends(data) {
    const resultsContent = document.getElementById('resultsContent');
    
    // Handle both structured and text responses
    let content;
    if (data.marketTrends && typeof data.marketTrends === 'object') {
        // Structured response
        const trends = data.marketTrends;
        content = `
            <h3>📈 Market Trends for ${data.role}</h3>
            
            <div class="recommendation-card">
                <h4>📊 Market Overview</h4>
                <p><strong>Demand Level:</strong> ${trends.demand || 'Moderate'}</p>
                <p><strong>Growth Outlook:</strong> ${trends.growth || 'Stable'}</p>
            </div>

            <div class="recommendation-card">
                <h4>🔥 Current Trends</h4>
                <ul>
                    ${trends.trends?.slice(0, 5).map(trend => `<li>${trend}</li>`).join('') || '<li>AI integration in traditional roles</li>'}
                </ul>
            </div>

            <div class="recommendation-card">
                <h4>🚀 Opportunities</h4>
                <ul>
                    ${trends.opportunities?.slice(0, 3).map(opp => `<li>${opp}</li>`).join('') || '<li>Continuous learning and adaptation</li>'}
                </ul>
            </div>
        `;
    } else {
        // Text response
        const responseText = data.marketTrends || data.response || data;
        content = `
            <h3>📈 Market Trends for ${userProfile.currentRole}</h3>
            <div class="analysis-content">
                ${formatAnalysisText(responseText)}
            </div>
        `;
    }
    
    resultsContent.innerHTML = content;
}

function displayQuickWins(data) {
    const resultsContent = document.getElementById('resultsContent');
    
    // Handle both structured and text responses
    let content;
    if (data.quickWins && Array.isArray(data.quickWins)) {
        // Structured response
        content = `
            <h3>⭐ AI Quick Wins for ${data.role}</h3>
            
            <div class="recommendation-card">
                <h4>🚀 Immediate Actions</h4>
                <ul>
                    ${data.quickWins?.map(win => `<li>${win}</li>`).join('') || '<li>Start using AI tools daily</li>'}
                </ul>
            </div>

            <div class="recommendation-card">
                <h4>🛠️ Specific Tools</h4>
                ${data.detailedActions?.map(action => `
                    <div style="margin-bottom: 15px; padding: 10px; background: #f0f0f0; border-radius: 5px;">
                        <h5>${action.tool}</h5>
                        <p><strong>Action:</strong> ${action.action}</p>
                        <p><strong>Time:</strong> ${action.timeToImplement} | <strong>Impact:</strong> ${action.expectedImpact}</p>
                    </div>
                `).join('') || '<p>Use AI productivity tools to enhance your workflow</p>'}
            </div>

            <div class="recommendation-card">
                <h4>📅 4-Week Plan</h4>
                ${data.gettingStarted ? Object.entries(data.gettingStarted).map(([week, action]) => `
                    <p><strong>${week}:</strong> ${action}</p>
                `).join('') : '<p>Start with one AI tool and expand gradually</p>'}
            </div>
        `;
    } else {
        // Text response
        const responseText = data.quickWins || data.response || data;
        content = `
            <h3>⭐ AI Quick Wins for ${userProfile.currentRole}</h3>
            <div class="analysis-content">
                ${formatAnalysisText(responseText)}
            </div>
        `;
    }
    
    resultsContent.innerHTML = content;
}

// Check API status on load
window.addEventListener('load', async () => {
    try {
        const response = await fetch('/health');
        const health = await response.json();
        
        if (health.status === 'healthy') {
            console.log('✅ AI Career Coach API is running');
        } else {
            console.warn('⚠️ API health check failed');
        }
    } catch (error) {
        console.error('❌ Failed to connect to API:', error);
    }
});

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    // Load all data first
    await loadAllData();
    
    // Initialize all search functionality
    initializeRoleSearch();
    initializeSkillsMultiselect();
    initializeGoalsDropdown();
    
    // Quick action buttons
    document.getElementById('getAISkillsBtn').addEventListener('click', getAISkillsRecommendations);
    document.getElementById('analyzeSkillsGapBtn').addEventListener('click', analyzeSkillsGap);
    document.getElementById('getMarketTrendsBtn').addEventListener('click', getMarketTrends);
    document.getElementById('showQuickWinsBtn').addEventListener('click', showQuickWins);
    
    // Chat functionality
    document.getElementById('sendChatBtn').addEventListener('click', sendChatMessage);
    document.getElementById('chatInput').addEventListener('keypress', handleChatKeyPress);
});