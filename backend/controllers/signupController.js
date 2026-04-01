const bcrypt = require("bcryptjs");
const { db } = require("../config/firebase");

exports.signup = async (req, res) => {

try {

const { email, password, phone } = req.body;

if (!email || !password) {
return res.status(400).json({ message: "Missing fields" });
}

const hashedPassword = await bcrypt.hash(password, 10);

await db.collection("users").add({
email: email,
password: hashedPassword,
phone: phone,
role: "user",
createdAt: new Date()
});

res.json({
message: "User created successfully"
});

} catch (error) {

console.error(error);
res.status(500).json({
message: "Server error"
});

}

};