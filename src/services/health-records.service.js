import { prisma } from "../config/prismaClient.js"

export const addRecords = async (id, type, value) => {
    console.log(type, value)
    const healthRecord = await prisma.healthRecord.create({
        data: {
            userId: id,
            type: type,
            value: value
        }
    })
    return healthRecord
}

export const getRecords = async () => {

    const healthRecord = await prisma.healthRecord.findMany({
        select: {
            id: true,
            userId: true,
            type: true,
            value: true,
            date: true
        }
    })
    return healthRecord
}

export const findRecords = async (id) => {
    const healthRecord = await prisma.healthRecord.findFirst({
        where: {
            id: id
        }
    })
    return healthRecord
}

export const deleteRecords = async (id) => {
    await prisma.healthRecord.delete({
        where: { id: id }
    })
}