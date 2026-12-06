import validator from "validator";
import { AppError } from "./app-error.js";

export const checkIfIdIsValid = (userId: string) => validator.isUUID(userId);
