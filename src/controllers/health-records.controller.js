import createError from 'http-errors'
import { addRecords, deleteRecords, findRecords, getRecords } from '../services/health-records.service.js'

export async function postRecordsController(req, res, next) {
    const user = req.user
    const id = user.id
    try {
        if (!user) {
            throw createError(403, "Forbidden: User only")
        }
        const { type, value } = req.body
        const HealthRecord = await addRecords(id, type, value)
        res.status(201).json({
            success: true,
            data: {
                id: HealthRecord.id,
                userId: HealthRecord.userId,
                type: HealthRecord.type,
                value: HealthRecord.value,
                recordedAt: HealthRecord.date
            }
        })
    } catch (error) {
        next(error)
    }
}

export async function getRecordsController(req, res, next) {
    try {
        const HealthRecord = await getRecords()
        console.log(HealthRecord)
        res.status(200).json({ HealthRecord })
    } catch (error) {
        next(error)
    }
}

export async function deleteRecordsController(req, res, next) {
    try {
        const users = req.users
        if (users) {
            throw createError(403, "Forbidden: User only")
        }
        const id = Number(req.params.id)
        const HealthRecord = await findRecords(id)
        if (!HealthRecord) {
            throw createError(404, "HealthRecord not found")
        }
        await deleteRecords(id)
        res.status(200).json({ 
            success: true,
            message: "HealthRecord deleted" 
        })
    } catch (error) {
        next(error)
    }
}