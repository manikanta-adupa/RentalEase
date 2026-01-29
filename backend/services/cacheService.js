const redisConfig = require('../config/redis');
const redis = require('ioredis');

const redisClient = new redis(redisConfig);

//get a value from the cache
const get = async (key) => {
    try {
        const value = await redisClient.get(key);
        if(value === null) {
            return null;
        }
        try {
            return JSON.parse(value);
        } catch (error) {
            return value;
        }
    } catch (error) {
        console.error('Error:', error);
        // throw error;
        return null;
    }
}

//set a value in the cache
const set = async (key, value, ttl) => {
    try {
        await redisClient.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
        console.error('Error:', error);
        // throw error;
        return null;
    }
}

//delete a value from the cache
const del = async (key) => {
    try {
        await redisClient.del(key);
    } catch (error) {
        console.error('Error:', error);
        // throw error;
        return null;
    }
}

const deletePattern = async (pattern) => {
    try {
        const keys = await redisClient.keys(pattern);
        if (keys.length > 0) {
            await redisClient.del(...keys);
        }
        return keys.length;
    } catch (error) {
        console.error('Error:', error);
        // throw error;
        return 0;
    }
}

redisClient.on('connect', () => {
    console.log('Redis connected');
});

redisClient.on('error', (err) => {
    console.error('Redis error:', err);
});

module.exports = {
    get,
    set,
    del,
    deletePattern
}
