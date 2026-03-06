import { prisma } from "../config/prismaClient.js"
import jwt from "jsonwebtoken"

export const findUserByUsername = async (username) => {
    const user = await prisma.user.findFirst({
        where: { username: username }
    })
    return user
}

export const findDoctorByUsername = async (username) => {
    const doctor = await prisma.doctor.findFirst({
        where: { username: username }
    })
    return doctor
}

export const createUser = async (username, hashPassword) => {
    const newUser = await prisma.user.create({
        data: {
            username,
            password: hashPassword

        }
    })
    return newUser
}

export const createDoctor = async (username, hashPassword, specialization) => {
    const newDoctor = await prisma.doctor.create({
        data: {
            username,
            password: hashPassword,
            specialization

        }
    })
    return newDoctor
}

export const createUserToken = async (user) => {
    const payload = {
        id: user.id,
        username: user.username
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn: '1d'
    })
    return token
}

export const createDoctorToken = async (doctor) => {
    const payload = {
        id: doctor.id,
        username: doctor.username,
        specialization: doctor.specialization
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn: '1d'
    })
    return token
}

export const findUserById = async (id) => {
    const user = await prisma.user.findFirst({
        where: { id: id }
    })
    return user
}

export const findDoctorById = async (id) => {
    const doctor = await prisma.doctor.findFirst({
        where: { id: id }
    })
    return doctor
}

export const editUser = async (newUsername, hashPassword, id) => {
    const result = await prisma.user.update({
        where: { id: id },
        data: {
            username: newUsername,
            password: hashPassword
        }
    })
    return result
}

export const editDoctor = async (newUsername, hashPassword, id, specialization) => {
    const result = await prisma.doctor.update({
        where: { id : id },
        data: {
            username: newUsername,
            password: hashPassword,
            specialization: specialization
        }
    })
    return result
}