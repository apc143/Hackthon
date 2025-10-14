const fs = require('fs').promises;
const path = require('path');

class CustomRolesService {
  constructor() {
    this.dataFiles = {
      roles: path.join(__dirname, '../custom-roles.json'),
      skills: path.join(__dirname, '../custom-skills.json'),
      goals: path.join(__dirname, '../custom-goals.json')
    };
    
    this.customData = {
      roles: [],
      skills: [],
      goals: []
    };
    
    this.loadAllCustomData();
  }

  async loadAllCustomData() {
    for (const [type, filePath] of Object.entries(this.dataFiles)) {
      try {
        const data = await fs.readFile(filePath, 'utf-8');
        this.customData[type] = JSON.parse(data);
        console.log(`✅ Loaded ${this.customData[type].length} custom ${type}`);
      } catch (error) {
        this.customData[type] = [];
        console.log(`📝 Starting with empty custom ${type} database`);
      }
    }
  }

  async loadCustomRoles() {
    // Legacy method for backward compatibility
    await this.loadCustomData('roles');
  }

  async loadCustomData(type) {
    if (!this.dataFiles[type]) {
      throw new Error(`Invalid data type: ${type}`);
    }
    
    try {
      const data = await fs.readFile(this.dataFiles[type], 'utf-8');
      this.customData[type] = JSON.parse(data);
      console.log(`✅ Loaded ${this.customData[type].length} custom ${type}`);
    } catch (error) {
      this.customData[type] = [];
      console.log(`📝 Starting with empty custom ${type} database`);
    }
  }

  async saveCustomItem(itemName, type = 'roles') {
    try {
      if (!this.dataFiles[type]) {
        throw new Error(`Invalid data type: ${type}`);
      }

      // Clean and validate the item name
      const cleanItem = itemName.trim();
      if (!cleanItem || cleanItem.length < 2) {
        throw new Error(`${type.slice(0, -1)} name too short`);
      }

      // Check if item already exists (case-insensitive)
      const existsInCustom = this.customData[type].some(item => 
        item.toLowerCase() === cleanItem.toLowerCase()
      );

      if (existsInCustom) {
        return { success: true, message: `${type.slice(0, -1)} already exists in custom database` };
      }

      // Add to custom items
      this.customData[type].push(cleanItem);

      // Save to file
      await fs.writeFile(
        this.dataFiles[type], 
        JSON.stringify(this.customData[type], null, 2)
      );

      console.log(`💾 Added new custom ${type.slice(0, -1)}: "${cleanItem}"`);
      
      return { 
        success: true, 
        message: `New ${type.slice(0, -1)} saved successfully`,
        item: cleanItem,
        total: this.customData[type].length
      };

    } catch (error) {
      console.error(`Error saving custom ${type.slice(0, -1)}:`, error);
      return { 
        success: false, 
        message: `Failed to save custom ${type.slice(0, -1)}: ` + error.message 
      };
    }
  }

  async saveCustomRole(roleName) {
    // Legacy method for backward compatibility
    return await this.saveCustomItem(roleName, 'roles');
  }

  getAllCustomData(type) {
    if (!this.customData[type]) {
      return [];
    }
    return [...this.customData[type]]; // Return a copy
  }

  getAllCustomRoles() {
    // Legacy method for backward compatibility
    return this.getAllCustomData('roles');
  }

  async checkAndSaveIfNew(itemName, predefinedItems = [], type = 'roles') {
    const cleanItem = itemName.trim();
    
    // Check if item exists in predefined items (case-insensitive)
    const existsInPredefined = predefinedItems.some(item => 
      item.toLowerCase() === cleanItem.toLowerCase()
    );

    // If it's not in predefined items, save it as custom
    if (!existsInPredefined && cleanItem.length >= 2) {
      return await this.saveCustomItem(cleanItem, type);
    }

    return { success: true, message: `${type.slice(0, -1)} already exists in predefined list` };
  }

  // Get statistics for all types
  getStats() {
    return {
      roles: {
        total: this.customData.roles.length,
        latest: this.customData.roles.slice(-3)
      },
      skills: {
        total: this.customData.skills.length,
        latest: this.customData.skills.slice(-3)
      },
      goals: {
        total: this.customData.goals.length,
        latest: this.customData.goals.slice(-3)
      },
      createdAt: new Date().toISOString()
    };
  }
}

module.exports = CustomRolesService;