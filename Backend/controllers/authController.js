const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

//Register

exports.register=async (req,res) => {
    const {name, email, password}=req.body;

    const hash= await bcrypt.hash(password,10);
    const user=await User.create({name, email, password:hash});
    
    res.json({msg: "User Registered"});
};

//Login

exports.login = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) return res.status(400).json({ msg: "User Not Found" });

    const isMatch = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!isMatch) return res.status(400).json({ msg: "Wrong Password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//forget password
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "User not found" });

  const token = crypto.randomBytes(32).toString("hex");

  user.resetToken = token;
  user.resetTokenExpire = Date.now() + 10 * 60 * 1000; // 10 mins

  await user.save();

  const resetLink = `http://localhost:5173/reset-password/${token}`;

  console.log("RESET LINK:", resetLink);

  res.json({ msg: "Reset link generated (check console)" });
};

//Reset Password
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const user = await User.findOne({
    resetToken: token,
    resetTokenExpire: { $gt: Date.now() },
  });

  if (!user) return res.status(400).json({ msg: "Invalid or expired token" });

  const hash = await bcrypt.hash(password, 10);

  user.password = hash;
  user.resetToken = undefined;
  user.resetTokenExpire = undefined;

  await user.save();

  res.json({ msg: "Password reset successful" });
};