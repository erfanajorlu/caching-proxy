#!/usr/bin/env node
import { getKey, initRedis, setKey } from './services/redis';
import { parseArgs } from './utils/parse-args';
import * as http from "node:http";

const { origin, port } = parseArgs();

const server = http.createServer();

function sendJson(res: http.ServerResponse, status: number, payload: unknown, xCache?: 'HIT' | 'MISS') {
    const body = typeof payload === 'string' ? payload : JSON.stringify(payload);
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    if (xCache) res.setHeader('X-Cache', xCache);
    res.end(body);
}


server.on('request', async (req, res) => {
    const url = req.url ?? '/';
    const key = `${origin}${url}`;
    try {
        const cacheRes = await getKey(key);
        if (cacheRes) {
            sendJson(res, 200, cacheRes, 'HIT');
            return;
        }

        const fetchRes = await fetch(key);
        if (!fetchRes.ok) {
            return sendJson(res, fetchRes.status, { error: 'Bad response' });
        }

        const data = await fetchRes.json();

        await setKey(`${origin}${url}`, JSON.stringify(data));
        return sendJson(res, 200, data, 'MISS');
    } catch (err) {
        console.error('Request error:', err);
        return sendJson(res, 500, { error: 'Internal Server Error' });
    }
});


async function main() {
    try {
        await initRedis();
    } catch (err) {
        console.error("Failed to connect to redis");
        process.exit(1);
    }
    server.listen(port, () => {
        console.log(`Caching proxy server running on ${port}`);
    });
}

main();
