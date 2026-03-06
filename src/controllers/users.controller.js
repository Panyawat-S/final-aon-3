import bcrypt from 'bcrypt'
import { editDoctor, editUser } from '../services/auth.service.js'


export function userGetMeController(req, res) {
    const { id, username } = req.user
    res.status(200).json({ id, username })
}

export function doctorGetMeController(req, res) {
    const { id, username, specialization } = req.doctor
    res.status(200).json({ id, username, specialization })
}

export async function userEditMeController(req, res, next) {
    const { username, password } = req.body
    const user = req.user
    const id = user.id
    const newUsername = username
    // console.log('abc', username, password, user)
    try {
        const hashPassword = await bcrypt.hash(password, 5)
        await editUser(newUsername, hashPassword, id)
        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: {
                id: user.id,
                username: username
            }
        })
    } catch (error) {
        next(error)
    }
}

export async function doctorEditMeController(req, res, next) {
    const { username, password, specialization } = req.body
    const user = req.doctor
    const id = user.id
    const newUsername = username
    const newSpecialization = specialization
    try {
        const hashPassword = await bcrypt.hash(password, 5)
        await editDoctor(newUsername, hashPassword, id, newSpecialization)
        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: {
                id: user.id,
                username: username,
                specialization: newSpecialization
            }
        })
    } catch (error) {
        next(error)
    }
    res.send("edit me")
}