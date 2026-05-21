import jwt from "jsonwebtoken";
import User from "../modules/users/user.model.js";


const authMiddleware = async (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    // check token exists
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    // format:
    // Bearer TOKEN
    const token = authHeader.split(" ")[1];   //["Bearer", "eyJhbGciOiJIUzI1NiJ..."] something like this 


    // verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );


    // attach user info
    const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        req.user = user;



    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });

  }
};



export default authMiddleware;