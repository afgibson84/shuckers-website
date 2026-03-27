import { z } from 'zod'

export const tryoutRegistrationSchema = z.object({
  playerFirstName: z.string().trim().min(1),
  playerLastName: z.string().trim().min(1),
  birthDate: z.string().trim().min(1),
  graduationYear: z.string().trim().min(1),
  position: z.string().trim().min(1),
  currentSchool: z.string().trim().min(1),
  priorClubTeam: z.string().trim().optional().default(''),
  parentName: z.string().trim().min(1),
  parentEmail: z.string().trim().email(),
  parentPhone: z.string().trim().min(1),
  emergencyContact: z.string().trim().min(1),
  emergencyPhone: z.string().trim().min(1),
  tryoutDate: z.string().trim().min(1),
  experience: z.string().trim().optional().default(''),
  additionalInfo: z.string().trim().optional().default(''),
  agreeToTerms: z.boolean().refine((value) => value, {
    message: 'Terms must be accepted.',
  }),
  agreeToPhotos: z.boolean().default(false),
})

export type TryoutRegistrationInput = z.infer<typeof tryoutRegistrationSchema>
