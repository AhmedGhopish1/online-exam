import { Diploma } from "./diplomas"

export interface DiplomaByIdResponse {
  status: boolean
  code: number
  payload: Payload
}

export interface Payload {
  diploma: Diploma
}

export interface Exam {
  id: string
  title: string
  description: string
  image: string
  duration: number
  createdAt: string
  questionsCount: number
}
