const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { createHash } = require('node:crypto')

const bundled = [0, 1, 2].map(i => `assets/images/backgrounds/${i}.jpg`)
const cacheFile = /^[a-f0-9]{64}\.(?:jpe?g|png|webp)$/

async function validateImage(blob){
    const bitmap = await globalThis.createImageBitmap(blob)
    bitmap.close()
}

function backgrounds(root, distribution, request = fetch, validate = validateImage){
    const dir = path.join(root, 'backgrounds')
    const manifest = path.join(dir, 'playlist.json')
    const file = name => path.join(dir, name)
    let names = []
    let files = []
    try {
        const saved = JSON.parse(fs.readFileSync(manifest, 'utf8'))
        files = fs.readdirSync(dir)
        const present = new Set(files)
        names = saved.filter(name => typeof name === 'string' && cacheFile.test(name) && present.has(name))
    } catch(error) {
        if(error.code !== 'ENOENT') console.warn('Cannot read background playlist', error)
    }
    // Retired files may still be on screen until the next launch.
    const active = new Set(names)
    const cleanup = (async () => {
        for(const name of files){
            if(cacheFile.test(name) && !active.has(name)){
                await fs.promises.unlink(file(name)).catch(console.warn)
            }
        }
    })()
    const urls = names.length ? names.map(name => pathToFileURL(file(name)).href) : bundled

    async function get(url){
        const response = await request(url, { signal: AbortSignal.timeout(30000), cache: 'no-store', credentials: 'omit' })
        if(!response.ok) throw Error(`Background storage HTTP ${response.status}`)
        return response
    }

    async function sync(){
        await cleanup
        const folder = new URL('backgrounds/', distribution)
        const [, bucket, ...segments] = folder.pathname.split('/')
        const prefix = segments.join('/')
        const listing = new URL(`/storage/v1/b/${bucket}/o`, folder)
        listing.searchParams.set('prefix', prefix)
        listing.searchParams.set('delimiter', '/')
        listing.searchParams.set('fields', 'items(name,generation),nextPageToken')
        const next = []
        await fs.promises.mkdir(dir, { recursive: true })
        let token
        do {
            if(token) listing.searchParams.set('pageToken', token)
            const page = await (await get(listing)).json()
            for(const { name, generation } of page.items || []){
                if(!name.startsWith(prefix) || !/^[^/]+\.(jpe?g|png|webp)$/i.test(name.slice(prefix.length))) continue
                if(!/^\d+$/.test(generation)) throw Error('Missing background version')
                const key = createHash('sha256').update(`${name}:${generation}`).digest('hex') + path.extname(name).toLowerCase()
                if(!active.has(key)){
                    const media = new URL(`${listing.pathname}/${encodeURIComponent(name)}`, folder)
                    media.searchParams.set('alt', 'media')
                    media.searchParams.set('generation', generation)
                    const blob = await (await get(media)).blob()
                    await validate(blob)
                    await fs.promises.writeFile(file(key), Buffer.from(await blob.arrayBuffer()))
                }
                next.push(key)
            }
            token = page.nextPageToken
        } while(token)
        // Publish only a complete snapshot, even if the network failed midway.
        await fs.promises.writeFile(`${manifest}.tmp`, JSON.stringify(next))
        await fs.promises.rename(`${manifest}.tmp`, manifest)
    }
    return { urls, sync, cleanup }
}

module.exports = { backgrounds }
