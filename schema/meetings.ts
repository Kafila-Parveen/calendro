import { startOfDay } from "date-fns"
import z from "zod"

// Base schema used for both creating and processing a meeting
const meetingSchemaBase = z.object({
  startTime: z.date().min(new Date()),

  guestEmail: z.string().email().min(1, "Required"),

  guestName: z.string().min(1, "Required"),
  guestNotes: z.string().optional(),

  timezone: z.string().min(1, "Required"),
})

// Schema for validating the meeting form input
export const meetingFormSchema = z
  .object({
    date: z.date().min(startOfDay(new Date()), "Must be in the future"),
  })
  .merge(meetingSchemaBase)

// Schema for handling a meeting action, like saving it to the database
export const meetingActionSchema = z
  .object({
    eventId: z.string().min(1, "Required"),
    clerkUserId: z.string().min(1, "Required"),
  })
  .merge(meetingSchemaBase)