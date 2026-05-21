import bcrypt from "bcrypt";
import User from "../users/user.model.js";
import jwt from "jsonwebtoken";

const registerUser = async (payload) => {
  const { name, email, password } = payload;

  // check existing user
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // create user
  const user = await User.create({
    name,      //sortened since the name field and email feilds are the same 
    email,
    password: hashedPassword,
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
};


const loginUser = async (payload) => {

  const { email, password } = payload;



  // check user
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid credentials");
  }



  // compare password
  const isPasswordMatched = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatched) {
    throw new Error("Invalid credentials");
  }



  // generate token
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );



  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export { registerUser,loginUser};
