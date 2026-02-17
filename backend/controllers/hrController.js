
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

const createHR = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newHR = new User({
            name,
            email,
            password: hashedPassword,
            role: "hr",
            profileImage: ""
        });

        await newHR.save();
        return res.status(200).json({ success: true, message: "HR user created successfully" });

    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error in creating HR" });
    }
}

const getHRs = async (req, res) => {
    try {
        const hrs = await User.find({ role: "hr" }).select("-password");
        return res.status(200).json({ success: true, hrs });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error in fetching HRs" });
    }
}

const getHR = async (req, res) => {
    try {
        const { id } = req.params;
        const hr = await User.findById(id).select("-password");
        if (!hr) {
            return res.status(404).json({ success: false, error: "HR not found" });
        }
        return res.status(200).json({ success: true, hr });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error in fetching HR" });
    }
}

const updateHR = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const hr = await User.findByIdAndUpdate(id, { name, email }, { new: true }).select("-password");
        if (!hr) {
            return res.status(404).json({ success: false, error: "HR not found" });
        }
        return res.status(200).json({ success: true, hr });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error in updating HR" });
    }
}

// Optional: Delete HR if needed (User said CRUD)
const deleteHR = async (req, res) => {
    try {
        const { id } = req.params;
        const hr = await User.findByIdAndDelete(id);
        if (!hr) {
            return res.status(404).json({ success: false, error: "HR not found" });
        }
        return res.status(200).json({ success: true, message: "HR deleted successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Server error in deleting HR" });
    }
}

export { createHR, getHRs, getHR, updateHR, deleteHR };
