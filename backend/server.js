const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// Connexion à la base de données MongoDB
mongoose.connect('mongodb://localhost:27017/coursesDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Schéma du cours
const courseSchema = new mongoose.Schema({
    title: String,
    tutor: String,
    thumbnail: String,
    price: String,
    videosCount: Number,
    date: { type: Date, default: Date.now }
});

const Course = mongoose.model('Course', courseSchema);

// Route pour obtenir les playlists des cours
app.get('/api/courses', async(req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.post('/api/courses/add', async(req, res) => {
    const { title, tutor, thumbnail, price, videosCount } = req.body;

    if (!title || !tutor || !thumbnail || !videosCount) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const newCourse = new Course({
            title,
            tutor,
            thumbnail,
            price,
            videosCount
        });

        await newCourse.save();
        res.status(201).json({ message: 'Course added successfully!', courseId: newCourse._id });
    } catch (err) {
        res.status(500).json({ message: 'Failed to add course' });
    }
});

const videoSchema = new mongoose.Schema({
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    title: String,
    url: String,
    date: { type: Date, default: Date.now }
});

const Video = mongoose.model('Video', videoSchema);

// Route POST pour ajouter une nouvelle vidéo
app.post('/api/videos', async(req, res) => {
    const { courseId, videoTitle, videoUrl } = req.body;


    if (!courseId || !videoTitle || !videoUrl) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const newVideo = new Video({
            courseId,
            title: videoTitle,
            url: videoUrl
        });

        await newVideo.save();
        res.status(201).json({ message: 'Video added successfully!' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to add video' });
    }
});

// Route pour obtenir les détails d'un cours et ses vidéos
app.get('/api/courses/:id', async(req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        const videos = await Video.find({ courseId: req.params.id });

        res.json({ course, videos });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/videos/:id', async(req, res) => {
    try {
        const videoId = req.params.id;
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({ message: 'Video not found' });
        }
        res.json(video);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});


// Liste pour les commentaires
const commentSchema = new mongoose.Schema({
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
    username: String,
    comment: String,
    date: { type: Date, default: Date.now }
});

const Comment = mongoose.model('Comment', commentSchema);

// Route pour ajouter un commentaire à une vidéo
app.post('/api/comments', async(req, res) => {
    const { videoId, username, comment } = req.body;

    if (!videoId || !username || !comment) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const newComment = new Comment({
            videoId,
            username,
            comment
        });

        await newComment.save();
        res.status(201).json({ message: 'Comment added successfully!' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to add comment' });
    }
});

// Route pour obtenir les commentaires d'une vidéo
app.get('/api/comments/:videoId', async(req, res) => {
    try {
        const comments = await Comment.find({ videoId: req.params.videoId });
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch comments' });
    }
});



const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, enum: ['student', 'teacher'], required: true },
});

const User = mongoose.model('User', userSchema);


app.post('/api/register', async(req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        // Hash du mot de passe
        //const hashedPassword = await bcrypt.hash(password, 10);

        // Création d'un nouvel utilisateur
        const newUser = new User({
            name,
            email,
            password /*: hashedPassword*/ ,
            role,
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });

    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
});

// Login
app.post('/api/login', async(req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found mmmm' });
        }

        // Vérification du mot de passe
        /* const isMatch = await bcrypt.compare(password, user.password);
         if (!isMatch) {
             return res.status(400).json({ message: 'Invalid credentials' });
         }*/

        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        //const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        //console.log('Token:', token);
        res.json({ message: 'Login successful', role: user.role, conn: user.name /*, token */ });

    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
});

app.get('/api/teachers', async(req, res) => {
    try {
        const teachers = await User.find({ role: 'teacher' });
        res.json(teachers);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch teachers' });
    }
});


// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});