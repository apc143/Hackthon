const express = require('express');
const router = express.Router();

// Save a new custom item (role, skill, or goal)
router.post('/save', async (req, res) => {
  try {
    const { customRolesService } = req.services;
    const { itemName, type = 'roles' } = req.body;

    if (!itemName || typeof itemName !== 'string') {
      return res.status(400).json({
        error: `${type.slice(0, -1)} name is required`,
        example: { itemName: `My Custom ${type.slice(0, -1)}`, type: type }
      });
    }

    if (!['roles', 'skills', 'goals'].includes(type)) {
      return res.status(400).json({
        error: 'Invalid type. Must be: roles, skills, or goals'
      });
    }

    // Load predefined items to check against
    const predefinedItems = req.app.locals[`common${type.charAt(0).toUpperCase() + type.slice(1)}`] || [];
    
    const result = await customRolesService.checkAndSaveIfNew(itemName, predefinedItems, type);

    res.json({
      success: result.success,
      message: result.message,
      item: result.item,
      type: type,
      stats: customRolesService.getStats()
    });

  } catch (error) {
    console.error(`Custom ${req.body.type || 'item'} save error:`, error);
    res.status(500).json({
      error: `Failed to save custom ${req.body.type || 'item'}`,
      message: error.message
    });
  }
});

// Get all available items of a specific type (predefined + custom)
router.get('/all/:type', async (req, res) => {
  try {
    const { customRolesService } = req.services;
    const { type } = req.params;

    if (!['roles', 'skills', 'goals'].includes(type)) {
      return res.status(400).json({
        error: 'Invalid type. Must be: roles, skills, or goals'
      });
    }

    const predefinedItems = req.app.locals[`common${type.charAt(0).toUpperCase() + type.slice(1)}`] || [];
    const customItems = customRolesService.getAllCustomData(type);

    // Combine and sort all items
    const allItems = [...predefinedItems, ...customItems]
      .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

    // Remove duplicates (case-insensitive)
    const uniqueItems = allItems.filter((item, index, arr) => 
      index === 0 || item.toLowerCase() !== arr[index - 1].toLowerCase()
    );

    res.json({
      success: true,
      items: uniqueItems,
      type: type,
      stats: {
        predefinedCount: predefinedItems.length,
        customCount: customItems.length,
        totalCount: uniqueItems.length
      }
    });

  } catch (error) {
    console.error(`Get ${req.params.type} error:`, error);
    res.status(500).json({
      error: `Failed to get ${req.params.type}`,
      message: error.message
    });
  }
});

// Legacy route for backward compatibility
router.get('/all', async (req, res) => {
  try {
    const { customRolesService } = req.services;
    const predefinedRoles = req.app.locals.commonRoles || [];
    const customRoles = customRolesService.getAllCustomData('roles');

    // Combine and sort all roles
    const allRoles = [...predefinedRoles, ...customRoles]
      .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

    // Remove duplicates (case-insensitive)
    const uniqueRoles = allRoles.filter((role, index, arr) => 
      index === 0 || role.toLowerCase() !== arr[index - 1].toLowerCase()
    );

    res.json({
      success: true,
      roles: uniqueRoles,
      stats: {
        predefinedCount: predefinedRoles.length,
        customCount: customRoles.length,
        totalCount: uniqueRoles.length
      }
    });

  } catch (error) {
    console.error('Get roles error:', error);
    res.status(500).json({
      error: 'Failed to get roles',
      message: error.message
    });
  }
});

// Get custom data statistics for all types
router.get('/stats', async (req, res) => {
  try {
    const { customRolesService } = req.services;
    const stats = customRolesService.getStats();

    res.json({
      success: true,
      ...stats
    });

  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      error: 'Failed to get statistics',
      message: error.message
    });
  }
});

module.exports = router;