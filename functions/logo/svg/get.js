// Cloudflare Pages Function：GET /logo/svg/get?k=<分类>&p=<页码>
// 从静态 db.json 读取分类下的 SVG 文件名并分页返回（每页 20 个）。
const PAGE_SIZE = 20;
const JSON_HEADERS = { 'Content-Type': 'application/json;charset=UTF-8' };

// 同一 isolate 内复用解析结果，避免每次请求都重新拉取并解析 130KB 的 db.json
let dbCache = null;

async function loadDb(env, request) {
    if (dbCache) return dbCache;
    const res = await env.ASSETS.fetch(new URL('/db.json', request.url));
    if (!res.ok) throw new Error('db.json HTTP ' + res.status);
    dbCache = await res.json();
    return dbCache;
}

function json(body, { status = 200, cache = 'no-store' } = {}) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { ...JSON_HEADERS, 'Cache-Control': cache }
    });
}

export async function onRequestGet(context) {
    const { request, env } = context;
    const url = new URL(request.url);
    const category = url.searchParams.get('k') || '';
    const page = Math.max(1, parseInt(url.searchParams.get('p'), 10) || 1);

    try {
        const db = await loadDb(env, request);

        // 仅接受 db.json 自身的键，避免 __proto__ 等原型属性被当成分类
        if (!Object.prototype.hasOwnProperty.call(db, category) || !Array.isArray(db[category])) {
            return json({ code: 404, msg: '找不到该分类', data: [] });
        }

        const start = (page - 1) * PAGE_SIZE;
        // 前端约定：文件名前加 3 位占位前缀 "xxx"
        const data = db[category].slice(start, start + PAGE_SIZE).map((file) => `xxx${file}`);

        return json({ code: 200, msg: 'success', data }, { cache: 'public, max-age=300' });
    } catch (err) {
        dbCache = null;
        return json({ code: 500, msg: '服务器读取 JSON 失败: ' + err.message, data: [] });
    }
}
