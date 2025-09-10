import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());

// --- VERİTABANI BAĞLANTISI ---
const mongoURI = 'mongodb://localhost:27017/motoruh';
mongoose.connect(mongoURI)
    .then(() => console.log('MongoDB veritabanına başarıyla bağlanıldı!'))
    .catch(err => console.error('Veritabanı bağlantı hatası:', err));

// --- VERİTABANI MODELLERİ ---
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dob: { type: Date, required: true },
    registrationDate: { type: Date, default: Date.now },
    profilePicture: { type: String, default: 'https://placehold.co/150x150/2d2d2d/F5F6FA?text=?' },
    coverPicture: { type: String, default: 'https://placehold.co/1600x400/1a1a1a/2d2d2d?text=+' },
    about: { type: String, default: '' },
    garage: [Object],
    isBanned: { type: Boolean, default: false },
    selectedFrame: { type: String, default: '' }
});
const User = mongoose.model('User', userSchema);

const eventSchema = new mongoose.Schema({
    eventName: { type: String, required: true },
    description: { type: String, required: true },
    meetupPoint: { type: String, required: true },
    eventDate: { type: Date, required: true },
    maxAttendees: { type: Number, required: true, min: 2 },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    attendees: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        userName: String
    }]
});
const Event = mongoose.model('Event', eventSchema);

// YORUM ŞEMASI (İç içe yorumlar için kendini çağırabilen bir yapı)
const commentSchema = new mongoose.Schema({
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    content: { type: String, required: true },
    reactions: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        reactionType: String
    }],
    date: { type: Date, default: Date.now }
});
commentSchema.add({ replies: [commentSchema] }); // İç içe yorumlar için

const threadSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    images: [String],
    reactions: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        reactionType: String
    }],
    comments: [commentSchema],
    bestAnswerId: { type: mongoose.Schema.Types.ObjectId, default: null },

    // --- YENİ EKLENEN İNCELEME ALANLARI ---
    isReview: { type: Boolean, default: false }, // Bu konunun bir inceleme olup olmadığını belirtir
    productName: { type: String }, // İncelenen ürünün adı
    rating: { type: Number },      // 1-5 arası puan
    pros: { type: String },         // Artıları
    cons: { type: String }          // Eksileri
});
const Thread = mongoose.model('Thread', threadSchema);

const brands = [
    { name: "Honda", logo: "images/logo1.png" },
     { name: "Yamaha", logo: "images/logo2.png" },
     { name: "Kawasaki", logo: "images/logo3.png", logoPlaceholder: "logo3" },
    { name: "Ducati", logo: "images/logo4.png", logoPlaceholder: "logo4" },
    { name: "BMW", logo: "images/logo5.png", logoPlaceholder: "logo5" },
    { name: "Suzuki", logo: "images/logo6.png", logoPlaceholder: "logo6" },
    { name: "KTM", logo: "images/logo7.png", logoPlaceholder: "logo7" },
    { name: "CFMOTO", logo: "images/logo8.png", logoPlaceholder: "logo8" },
    { name: "Aprilia", logo: "images/logo14.png", logoPlaceholder: "logo14" },
    { name: "Triumph", logo: "images/logo15.png", logoPlaceholder: "logo15" },
    { name: "Mondial", logo: "images/logo16.png", logoPlaceholder: "logo16" },
    { name: "Bajaj", logo: "images/logo17.png", logoPlaceholder: "logo17" },
];
const PORT = 3000;

// --- API ENDPOINT'LERİ ---

app.get('/', (req, res) => {
    res.send('Backend sunucusu çalışıyor!');
});

app.get('/api/brands', (req, res) => {
    res.json(brands);
});

app.post('/api/register', async (req, res) => {
    try {
        const { name, surname, email, password, dob } = req.body;
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(400).json({ message: "Bu e-posta adresi zaten kullanılıyor." });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            surname,
            email,
            password: hashedPassword,
            dob
        });
        await newUser.save();
        console.log("Yeni kullanıcı veritabanına kaydedildi:", newUser);
        res.status(201).json({ message: "Kullanıcı başarıyla oluşturuldu." });
    } catch (error) {
        console.error("Kayıt sırasında hata:", error);
        res.status(500).json({ message: "Sunucu hatası oluştu." });
    }
}); 

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({ message: "E-posta veya parola hatalı." });
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "E-posta veya parola hatalı." });
        }
        res.status(200).json({ 
            message: `Giriş başarılı! Hoş geldin, ${user.name}.`,
            user: {
                id: user._id,
                name: user.name
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Sunucu hatası oluştu." });
    }
});

app.get('/api/events', async (req, res) => {
    try {
        const events = await Event.find({ eventDate: { $gte: new Date() } }).sort({ eventDate: 1 });
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: "Etkinlikler alınırken bir hata oluştu." });
    }
});

app.post('/api/events', async (req, res) => {
    try {
        const { eventName, description, meetupPoint, eventDate, maxAttendees, authorId, authorName } = req.body;
        if (!eventName || !description || !meetupPoint || !eventDate || !maxAttendees || !authorId || !authorName) {
            return res.status(400).json({ message: "Lütfen tüm zorunlu alanları doldurun." });
        }
        const newEvent = new Event({
            eventName, description, meetupPoint, eventDate, maxAttendees,
            authorId: new mongoose.Types.ObjectId(authorId),
            authorName,
            attendees: [{ userId: new mongoose.Types.ObjectId(authorId), userName: authorName }]
        });
        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (error) {
        console.error("Etkinlik oluşturulurken hata:", error);
        res.status(500).json({ message: "Sunucu hatası oluştu." });
    }
});

app.post('/api/events/:eventId/attend', async (req, res) => {
    try {
        const { eventId } = req.params;
        const { userId, userName } = req.body;

        if (!userId || !userName) {
            return res.status(400).json({ message: "Kullanıcı bilgileri eksik." });
        }
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({ message: "Geçersiz etkinlik ID'si." });
        }
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: "Etkinlik bulunamadı." });
        }

        const isAttending = event.attendees.some(attendee => attendee.userId.toString() === userId.toString());
        if (isAttending) {
            event.attendees = event.attendees.filter(attendee => attendee.userId.toString() !== userId.toString());
        } else {
            if (event.attendees.length >= event.maxAttendees) {
                return res.status(400).json({ message: "Etkinlik kontenjanı dolu." });
            }
            event.attendees.push({ userId: new mongoose.Types.ObjectId(userId), userName });
        }
        await event.save();
        res.status(200).json(event);
    } catch (error) {
        console.error("Katılım işleminde hata:", error);
        res.status(500).json({ message: "Sunucu hatası oluştu." });
    }
});

app.post('/api/threads', async (req, res) => {
    try {
        const { title, content, authorId, authorName, category, images, isReview, productName, rating, pros, cons } = req.body;

        if (!title || !content || !authorId || !authorName || !category) {
            return res.status(400).json({ message: "Lütfen tüm zorunlu alanları doldurun." });
        }

        const newThread = new Thread({
            title, content, authorId: new mongoose.Types.ObjectId(authorId), authorName, category, images,
            isReview, productName, rating, pros, cons
        });

        await newThread.save();
        res.status(201).json(newThread);

    } catch (error) {
        console.error("Konu oluşturulurken hata:", error);
        res.status(500).json({ message: "Sunucu hatası oluştu." });
    }
});

app.get('/api/threads', async (req, res) => {
    try {
        const threads = await Thread.find().sort({ date: -1 });
        res.status(200).json(threads);
    } catch (error) {
        console.error("Konular alınırken bir hata oluştu:", error);
        res.status(500).json({ message: "Sunucu hatası: Konular alınamadı." });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const allUsers = await User.find({}, '-password');
        res.status(200).json(allUsers);
    } catch (error) {
        console.error("Kullanıcılar alınırken hata:", error);
        res.status(500).json({ message: "Kullanıcılar alınamadı." });
    }
});

// --- SUNUCUYU BAŞLATMA ---
app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı.`);
});