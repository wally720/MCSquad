const assert = require('node:assert/strict')
const { createRequire } = require('node:module')
const { join } = require('node:path')
const { test } = require('node:test')
const AdmZip = require('adm-zip')
const LangLoader = require('../app/assets/js/langloader')

test('ejs-electron uses the updated EJS to render the localized launcher and its partials', async () => {
    const adapterRequire = createRequire(require.resolve('ejs-electron'))
    const ejs = adapterRequire('ejs')
    assert.equal(adapterRequire.resolve('ejs'), require.resolve('ejs'))
    LangLoader.setupLanguage()
    const html = await ejs.renderFile(join(__dirname, '../app/app.ejs'), {
        bkid: 0,
        lang: LangLoader.queryEJS
    })
    assert.match(html, /<title>MCSquad Launcher Arcade<\/title>/)
    assert.match(html, /id="startupSurface"/)
    assert.match(html, /id="main"/)
})

test('Adm-Zip retains the entry API used to read native Minecraft libraries', () => {
    const zip = new AdmZip()
    const contents = Buffer.from('native library fixture')
    zip.addFile('nested/native.bin', contents)
    const entries = new AdmZip(zip.toBuffer()).getEntries()
    assert.equal(entries.length, 1)
    assert.equal(entries[0].entryName, 'nested/native.bin')
    assert.equal(entries[0].isDirectory, false)
    assert.deepEqual(entries[0].getData(), contents)
})
