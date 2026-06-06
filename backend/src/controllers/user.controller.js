import { User } from '../models/user.model.js';

const createUser = async (req, res) => {
      try {
            const { name, email, password, username } = req.body;
            const existingUser = await User.findOne({ email: email.toLowerCase() });
            if (existingUser) {
                  return res.status(400).json({ message: 'User already exists' });
            }
            if (!name || !email || !password || !username) {
                  return res.status(400).json({ message: 'All fields are required' });
            }
            const user = new User({ name, email: email.toLowerCase(), password, username });
            await user.save();
            res.status(201).json({ message: 'User created successfully', user: { id: user._id, name: user.name, email: user.email, username: user.username } });
      } catch (error) {
            console.error('Error creating user:', error);
            res.status(500).json({ message: 'Internal server error' });
      }
};

const loginUser = async (req, res) => {
      try{
            const { email, password } = req.body;
            const user = await User.findOne({ email: email.toLowerCase() });
            if (!user) {
                  return res.status(400).json({ message: 'User not found' });
            }
            const isMatch = await user.comparePassword(password);
            if (!isMatch) {
                  return res.status(400).json({ message: 'Invalid password' });
            }
            res.status(200).json({ message: 'Login successful', user: { id: user._id, name: user.name, email: user.email, username: user.username } });
      } catch (error) {
            console.error('Error logging in user:', error);
            res.status(500).json({ message: 'Internal server error' });
      }
};

const logoutUser = async (req, res) => {
      try {
            const { email } = req.body;
            const user = await User.findOne({ email: email.toLowerCase() });
            if (!user) {
                  return res.status(400).json({ message: 'User not found' });
            }
            // Implement logout logic (e.g., invalidate token, clear session)
            res.status(200).json({ message: 'Logout successful' });
      } catch (error) {
            console.error('Error logging out user:', error);
            res.status(500).json({ message: 'Internal server error' });
      }     
};

export { createUser, loginUser, logoutUser };
