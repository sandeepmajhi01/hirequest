import bcrypt from 'bcrypt'
import User from '../users/user.model.js'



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
    name,
    email,
    password: hashedPassword,
  });



  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
};



export {
  registerUser,
};