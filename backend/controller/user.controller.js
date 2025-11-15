import User from "../model/user.model.js";
import bcryptjs from "bcryptjs";

export const signup = async (req, res) => {
  try {
    // 구조 분해 할당
    const { fullname, email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }
    // password hashing
    const hashPassword = await bcryptjs.hash(password, 10);
    const createdUser = new User({
      fullname: fullname,
      email: email,
      password: hashPassword,
    });
    await createdUser.save();
    // 요청 성공, 서버가 새 리소스(User)를 생성
    res.status(201).json({
      message: "User Created successfully",
      user: {
        _id: createdUser._id,
        fullname: createdUser.fullname,
        email: createdUser.email,
      },
    });
  } catch (error) {
    console.log("Error: " + error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    // req.body에서 email, password 받기
    const { email, password } = req.body;
    // 이메일(DB)로 유저 검색
    const user = await User.findOne({ email });
    // 사용자 입력 패스워드와 DB의 해시된 패스워드 비교
    const isMatch = await bcryptjs.compare(password, user.password);
    if (!user || !isMatch) {
      // Bad Request
      return res.status(400).json({ message: "Invalide username or password" });
    } else {
      res.status(200).json({
        message: "Login successful",
        user: {
          _id: user._id,
          fullname: user.fullname,
          email: user.email,
        },
      });
    }
  } catch (error) {
    console.log("Error: " + error.message);
  }
};
