import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {
        const userId = req.userId || req.body?.userId;
        if (!userId) {
            return res.json({ success: false, message: "User ID not found in request" });
        }
        const user = await userModel.findById(userId);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        res.json({ success: true, userdata:{ 
            name: user.name, 
            isAccountVerified: user.isAccountVerified,

        } 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};