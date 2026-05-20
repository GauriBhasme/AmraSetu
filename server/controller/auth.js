import User from "../models/User.js";

export const registerOrUpdateUser = async (req, res) => {
  try {
    const { firebaseUid, name, email, phone, isAnonymous, role } = req.body;

    if (!firebaseUid) {
      return res.status(400).json({ message: "firebaseUid is required" });
    }

    let user = await User.findOne({ firebaseUid });

    if (!user) {
      user = await User.create({
        firebaseUid,
        name: name || "",
        email: email || "",
        phone: phone || "",
        isAnonymous: isAnonymous || false,
        role: role || (isAnonymous ? "guest" : "user"),
      });
    } else {
      user.name = name ?? user.name;
      user.email = email ?? user.email;
      user.phone = phone ?? user.phone;
      user.isAnonymous = isAnonymous ?? user.isAnonymous;
      user.role = role ?? user.role;
      await user.save();
    }

    return res.status(200).json({
      message: "User saved successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const firebaseUid = req.user.uid;

    const user = await User.findOne({ firebaseUid });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export const upgradeUser = async (req, res) => {
  try {
    const firebaseUid = req.user.uid;
    const { name, phone, languagePreference } = req.body;

    const user = await User.findOneAndUpdate(
      { firebaseUid },
      {
        $set: {
          name,
          phone,
          languagePreference,
          isAnonymous: false,
          role: "verified_user",
          isVerified: true,
        },
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User upgraded successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};