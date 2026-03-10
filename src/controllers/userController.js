const User = require('../models/User');

const userController = {
  getAll: async (req, res) => {
    try {
      const { username } = req.query;
      
      let query = { deletedAt: null };
      
      if (username) {
        query.username = { $regex: username, $options: 'i' };
      }
      
      const users = await User.find(query).populate('role', 'name description');
      
      res.status(200).json({
        success: true,
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const user = await User.findOne({ _id: id, deletedAt: null }).populate('role', 'name description');
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  create: async (req, res) => {
    try {
      const { username, password, email, fullName, avatarUrl, role } = req.body;
      
      const existingUser = await User.findOne({ 
        $or: [{ username }, { email }] 
      });
      
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Username or email already exists'
        });
      }
      
      const user = new User({
        username,
        password,
        email,
        fullName: fullName || '',
        avatarUrl: avatarUrl || 'https://i.sstatic.net/l60Hf.png',
        role,
        loginCount: 0
      });
      
      await user.save();
      
      res.status(201).json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  delete: async (req, res) => {
    try {
      const { id } = req.params;
      
      const user = await User.findOneAndUpdate(
        { _id: id, deletedAt: null },
        { deletedAt: new Date() },
        { new: true }
      );
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'User deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  enable: async (req, res) => {
    try {
      const { email, username } = req.body;
      
      if (!email || !username) {
        return res.status(400).json({
          success: false,
          message: 'Email and username are required'
        });
      }
      
      const user = await User.findOneAndUpdate(
        { email, username, deletedAt: null },
        { status: true },
        { new: true }
      );
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found with provided email and username'
        });
      }
      
      res.status(200).json({
        success: true,
        data: user,
        message: 'User enabled successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  disable: async (req, res) => {
    try {
      const { email, username } = req.body;
      
      if (!email || !username) {
        return res.status(400).json({
          success: false,
          message: 'Email and username are required'
        });
      }
      
      const user = await User.findOneAndUpdate(
        { email, username, deletedAt: null },
        { status: false },
        { new: true }
      );
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found with provided email and username'
        });
      }
      
      res.status(200).json({
        success: true,
        data: user,
        message: 'User disabled successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  getUsersByRole: async (req, res) => {
    try {
      const { id } = req.params;
      
      const users = await User.find({ role: id, deletedAt: null }).populate('role', 'name description');
      
      res.status(200).json({
        success: true,
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = userController;
