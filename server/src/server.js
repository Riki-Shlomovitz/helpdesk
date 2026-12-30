const http = require('http');
const env = require('./shared/config/env');
const { app } = require('./app');
const { connectDB } = require('./dal/connection')

const start = async () => {
    try {
        await connectDB();
        const server = http.createServer(app)
        server.listen(env.port, () => {
            console.log(`Server is running on http://localhost:${env.port}`);
        });
    }
    catch (error) {
        console.error('Something went wrong:', error.message);
        process.exit(1);
    }
}
start();