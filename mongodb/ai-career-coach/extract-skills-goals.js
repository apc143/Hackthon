const fs = require('fs');
const path = require('path');

// Extract skills from skills.json
const skillsPath = path.join(__dirname, '../exports/skills.json');
const skills = JSON.parse(fs.readFileSync(skillsPath, 'utf-8'));

// Extract unique skill names
const skillNames = skills.map(skill => skill.name || skill.skill_name).filter(Boolean);
const uniqueSkills = [...new Set(skillNames)].sort();

console.log('Total unique skills found:', uniqueSkills.length);
console.log('\nFirst 30 skills:');
uniqueSkills.slice(0, 30).forEach((skill, index) => {
    console.log(`${index + 1}. ${skill}`);
});

// Save common skills
fs.writeFileSync(
    path.join(__dirname, 'common-skills.json'),
    JSON.stringify(uniqueSkills.slice(0, 100), null, 2) // Top 100 skills
);

// Create common career goals
const commonGoals = [
    "Become a Senior Developer",
    "Transition to Management",
    "Start My Own Company",
    "Become a Tech Lead",
    "Switch to Data Science",
    "Learn Machine Learning",
    "Get Remote Work",
    "Increase Salary",
    "Change Career Path",
    "Become a DevOps Engineer",
    "Master Cloud Technologies",
    "Become a Full Stack Developer",
    "Transition to Product Management",
    "Become a Solution Architect",
    "Learn AI and ML",
    "Get Promoted",
    "Build a Personal Brand",
    "Become an Independent Consultant",
    "Lead a Development Team",
    "Become a CTO",
    "Master Cybersecurity",
    "Transition to UX/UI Design",
    "Become a Data Engineer",
    "Learn Blockchain Development",
    "Become a Mobile App Developer",
    "Master DevSecOps",
    "Become a Cloud Architect",
    "Transition to Sales Engineering",
    "Become a Technical Writer",
    "Master API Development",
    "Become a Database Administrator",
    "Learn Game Development",
    "Become a QA Lead",
    "Master Microservices",
    "Transition to Research",
    "Become a Platform Engineer",
    "Learn Quantum Computing",
    "Master Container Technologies",
    "Become a Site Reliability Engineer",
    "Transition to Fintech"
];

fs.writeFileSync(
    path.join(__dirname, 'common-goals.json'),
    JSON.stringify(commonGoals, null, 2)
);

console.log(`\n✅ Saved ${uniqueSkills.slice(0, 100).length} common skills to common-skills.json`);
console.log(`✅ Saved ${commonGoals.length} common goals to common-goals.json`);