const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-15147.crce217.ap-south-1-1.ec2.cloud.redislabs.com',
        port:  15147
    }
});

module.exports = redisClient;
