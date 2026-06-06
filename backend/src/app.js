import express from 'express';

const app = express();
app.use(express.json());

import userRoutes from './routes/user.route.js';
import postRoutes from './routes/post.route.js';

app.use('/api/posts', postRoutes);

app.use('/api/users', userRoutes);


//example route http://localhost:5000/api/users/register




export default app;