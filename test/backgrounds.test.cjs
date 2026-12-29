const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { tmpdir } = require('node:os')
const { fileURLToPath } = require('node:url')
const { backgrounds } = require('../app/assets/js/backgrounds')

function setup(t){
    const dir = fs.mkdtempSync(path.join(tmpdir(), 'wallpapers-'))
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
    const repo = { pages: [], downloads: [] }
    const request = async url => {
        assert.equal(url.origin, 'https://storage.googleapis.com')
        if(url.searchParams.has('prefix')){
            assert.equal(url.searchParams.get('prefix'), 'launcher/prod/backgrounds/')
            const page = Number(url.searchParams.get('pageToken'))
            const items = repo.pages[page]?.map(([name, generation]) => ({ name: `launcher/prod/backgrounds/${name}`, generation }))
            return Response.json({ items, nextPageToken: repo.pages[page + 1] ? String(page + 1) : undefined })
        }
        const version = url.searchParams.get('generation')
        repo.downloads.push(version)
        return new Response(version)
    }
    repo.open = () => backgrounds(dir, 'https://storage.googleapis.com/test/launcher/prod/distribution.json', request, async blob => {
        if(await blob.text() === '99') throw Error('invalid image')
    })
    return repo
}

test('first run uses three bundled images; paginated updates only affect the next session', async t => {
    const repo = setup(t)
    const session = repo.open()
    assert.deepEqual(session.urls, [0, 1, 2].map(i => `assets/images/backgrounds/${i}.jpg`))
    repo.pages = [[['sky.jpg', '1']], [['lake.png', '2']]]
    await session.sync()
    assert.equal(session.urls.length, 3)
    const next = repo.open()
    assert.deepEqual(next.urls.map(url => fs.readFileSync(fileURLToPath(url), 'utf8')), ['1', '2'])
    await next.sync()
    assert.deepEqual(repo.downloads, ['1', '2'])
})

test('replacements and removals follow the remote folder, including an empty folder', async t => {
    const repo = setup(t)
    repo.pages = [[['sky.jpg', '1'], ['lake.png', '2']]]
    await repo.open().sync()
    const active = repo.open()
    repo.pages = [[['sky.jpg', '3']]]
    await active.sync()
    assert.ok(active.urls.every(url => fs.existsSync(fileURLToPath(url))))
    const next = repo.open()
    assert.equal(next.urls.length, 1)
    assert.equal(fs.readFileSync(fileURLToPath(next.urls[0]), 'utf8'), '3')
    await next.cleanup
    assert.ok(active.urls.every(url => !fs.existsSync(fileURLToPath(url))))
    repo.pages = []
    await next.sync()
    const empty = repo.open()
    await empty.cleanup
    assert.equal(empty.urls.length, 3)
})

test('failed updates preserve the last working playlist', async t => {
    const repo = setup(t)
    repo.pages = [[['sky.jpg', '1']]]
    await repo.open().sync()
    const active = repo.open()
    repo.pages = [[['broken.jpg', '99']]]
    await assert.rejects(active.sync(), /invalid image/)
    assert.deepEqual(repo.open().urls, active.urls)
})
