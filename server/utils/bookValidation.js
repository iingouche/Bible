import { body } from "express-validator";

export const bookValidator = [
    body('title', 'Введите название статьи').isString(),
    body('author', 'Введите автора').isString(),
    body('year', 'Введите год').isString(),
]