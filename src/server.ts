import { Server } from "http";
import app from "./app";
import { envVars } from "./app/config/env";


let server: Server;
const bootstrap = async () => {
    try {

        server = app.listen(envVars.PORT, () => {
            console.log(`Server is running on http://localhost:${envVars.PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error);
    }
}

bootstrap();