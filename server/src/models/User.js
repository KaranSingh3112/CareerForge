import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxLength: 100
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    passwordHash: {
        type: String,
        unique: true,
        sparse: true
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
},
    { timestamps: true }
);

userSchema.pre("validate", function () {
    if(this.isNew && !this.passwordHash && !this.googleId){
        this.invalidate("passwordHash", "A password or Google account is required");
    }
});

const User = mongoose.model("User", userSchema);

export default User;