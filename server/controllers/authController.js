import User from "../models/User.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import generateToken from "../utils/generateToken.js";


// Register
export const registerUser = async (req, res) => {
  try {

    const {
      name,
      email,
      password,
      goal
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        message: "Invalid Email"
      });
    }

    const existingUser = await User.findOne({
      email
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({

      name,

      email,

      password: hashedPassword,

      goal

    });

    res.status(201).json({

      success: true,

      token: generateToken(user._id),

      user

    });

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};




// Login

export const loginUser = async (req, res) => {

  try {

    const {

      email,

      password

    } = req.body;

    const user = await User.findOne({

      email

    });

    if (!user) {

      return res.status(404).json({

        message: "User not found"

      });

    }

    const isMatch = await bcrypt.compare(

      password,

      user.password

    );

    if (!isMatch) {

      return res.status(401).json({

        message: "Invalid Password"

      });

    }

    res.json({

      success: true,

      token: generateToken(user._id),

      user

    });

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};