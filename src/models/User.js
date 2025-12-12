import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        default: 'User'
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
    },
    image: {
        type: String,
        default: '/images/default-slate.png'
    },
    emailVerified: {
        type: Date,
    },
    favoriteIds: {
        type: [String],
        default: []
    }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
