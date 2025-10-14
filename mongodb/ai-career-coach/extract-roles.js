const fs = require('fs');
const path = require('path');

// Read job roles data
const jobRolesPath = path.join(__dirname, '../exports/job_roles.json');
const jobRoles = JSON.parse(fs.readFileSync(jobRolesPath, 'utf-8'));

// Extract unique role titles and clean them up
const roleSet = new Set();

jobRoles.forEach(job => {
    if (job.title) {
        // Remove seniority level prefixes and clean up
        let cleanTitle = job.title
            .replace(/^(Junior|Mid-Level|Senior|Lead|Principal)\s+/i, '')
            .replace(/^(Entry|Senior|Jr\.?|Sr\.?)\s+/i, '')
            .trim();
        
        roleSet.add(cleanTitle);
    }
});

// Convert to sorted array
const uniqueRoles = Array.from(roleSet).sort();

console.log('Total unique roles found:', uniqueRoles.length);
console.log('\nFirst 50 roles:');
uniqueRoles.slice(0, 50).forEach((role, index) => {
    console.log(`${index + 1}. ${role}`);
});

// Save to a smaller file for frontend use
const commonRoles = uniqueRoles.slice(0, 100); // Take top 100 most common patterns
fs.writeFileSync(
    path.join(__dirname, 'common-roles.json'),
    JSON.stringify(commonRoles, null, 2)
);

console.log(`\n✅ Saved ${commonRoles.length} common roles to common-roles.json`);