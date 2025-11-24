// server/api/flashcall.ts
import GreenSMS from 'greensms'

export default defineEventHandler(async(event) => {
    try {
        const flashcall = new GreenSMS({ user: process.env.GREENSMS_USER, pass: process.env.GREENSMS_PASS }),
            body = await readRawBody(event, "utf-8"),
            parsedBody = JSON.parse(body),
            phoneNumber = parsedBody.phone

        const data = await flashcall.call.send({ to: phoneNumber })

        return {
            data
        }
    } catch (error) {
        
        return {
            error
        }
    }
})
