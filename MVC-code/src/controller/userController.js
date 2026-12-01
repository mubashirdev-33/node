
import User from "../models/userSchema.js";
import { successRes, errRes } from "../utils/response.js";

// GET ALL USERS
const getAllUsers = async (req, res) => {

    try {

      const limit = Number(req.query.limit) || 10;
        const page = Number(req.query.page) || 1;
        const sort = Number(req.query.sort) || 1;

        const allUsers = await User.find().limit(limit).skip((page - 1) * limit).sort({ username: sort });

        return successRes(
            200,
            "true",
            "All users retrieved successfully!",
            res,
            allUsers
        );

    } catch (error) {

        return errRes(400, "false", error.message, res);

    }
};

// GET SINGLE USER BY USERNAME
const getSingleUser = async (req, res) => {
    try {
        const username = req.params.username;

        const user = await User.findOne({ username: username });

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        return successRes(200, true, "User found successfully", res, user);

    } catch (error) {
        return errRes(500, false, error.message, res);
    }
};

// UPDATE USER BY USERNAME
const updateUser = async (req, res) => {
    try {
        const username = req.params.username;

        const user = await User.findOne({ username: username });

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        user.username = req.body.username || user.username;
        user.email = req.body.email || user.email;
        user.password = req.body.password || user.password;

        await user.save();

        return successRes(200, true, "User updated successfully", res, user);

    } catch (error) {
        return errRes(500, false, error.message, res);
    }
};

// DELETE USER BY USERNAME
const deleteUser = async (req, res) => {
    try {
        const username = req.params.username;

        const user = await User.findOne({ username: username });

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        await user.deleteOne();

        return successRes(200, true, "User deleted successfully", res);

    } catch (error) {
        return errRes(500, false, error.message, res);
    }
};

export {getAllUsers,getSingleUser,updateUser, deleteUser};
