import User from "../src/models/User.js";

const user = new User({ name: "Test user", email: "test@example.com", googleId: "TEST-123"});

try {
    await user.validate();
    console.log("Valid User: ", user.email);
} catch (error) {
    console.log(error.message);
}