import dotenv from "dotenv";
dotenv.config();
interface EnvConfig {
    PORT: number
}


const loadEnvVariables = (): EnvConfig => {

    const requireEnvVariables = ["PORT"]

    requireEnvVariables.forEach((envVar) => {
        if (!process.env[envVar]) {
            throw new Error(`Missing required environment variable: ${envVar} in .env file. Please add it to .env file.`)
        }
    })

    return {
        PORT: Number(process.env.PORT)
    }
}

export const envVars = loadEnvVariables()