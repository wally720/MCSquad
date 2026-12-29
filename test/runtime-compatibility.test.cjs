const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { createRequire } = require('node:module')
const { join } = require('node:path')
const { test } = require('node:test')
const { runInNewContext } = require('node:vm')
const AdmZip = require('adm-zip')
const LangLoader = require('../app/assets/js/langloader')

test('ejs-electron uses the updated EJS to render the localized launcher and its partials', async () => {
    const adapterRequire = createRequire(require.resolve('ejs-electron'))
    const ejs = adapterRequire('ejs')
    assert.equal(adapterRequire.resolve('ejs'), require.resolve('ejs'))
    LangLoader.setupLanguage()
    const html = await ejs.renderFile(join(__dirname, '../app/app.ejs'), {
        lang: LangLoader.queryEJS
    })
    assert.match(html, /<title>MCSquad Launcher Arcade<\/title>/)
    assert.match(html, /id="startupSurface"/)
    assert.match(html, /id="main"/)
    assert.doesNotMatch(html, /\bbkid\b/)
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

const binder = readFileSync(join(__dirname, '../app/assets/js/scripts/uibinder.js'), 'utf8')
const landing = '#landingContainer'
const login = '#loginOptionsContainer'
const bundled = [0, 1, 2].map(i => `assets/images/backgrounds/${i}.jpg`)
const flush = () => new Promise(resolve => setImmediate(resolve))

function renderer({ urls = bundled, loggedIn = true, intro = false, sync = () => {}, initError } = {}) {
    const timeouts = []
    const intervals = []
    const idle = []
    const fades = []
    const loads = []
    const initialized = []
    const shown = []
    const warnings = []
    const body = { style: {} }
    const account = loggedIn ? { uuid: 'selected' } : null
    let authCalls = 0
    let syncCalls = 0
    let ready
    let distributionDone
    let finishAuth
    let rejectAuth
    const auth = new Promise((resolve, reject) => { finishAuth = resolve; rejectAuth = reject })
    const distro = { servers: [], getServerById() {} }
    const root = 'test-launcher-directory'
    const distroUrl = 'https://example.test/distribution.json'
    const dependencies = {
        path: {},
        'helios-distribution-types': {},
        './assets/js/authmanager': { validateSelected() { authCalls++; return auth } },
        './assets/js/configmanager': {
            getLauncherDirectory: () => root,
            getSelectedAccount: () => account,
            getAuthAccounts: () => account ? { selected: account } : {},
            getShowIntro: () => intro,
            getAllowPrerelease: () => false,
            getSelectedServer() {},
            setModConfigurations() {},
            save() {}
        },
        './assets/js/distromanager': { REMOTE_DISTRO_URL: distroUrl, DistroAPI: { getDistribution: () => distro } },
        './assets/js/backgrounds': {
            backgrounds(...args) {
                initialized.push(args)
                if(initError) throw initError
                return { urls, sync() { syncCalls++; return sync() } }
            }
        }
    }
    const context = {
        require: name => dependencies[name],
        document: {
            readyState: 'interactive',
            body,
            addEventListener: (event, callback) => { assert.equal(event, 'readystatechange'); ready = callback },
            getElementById: () => ({ style: {}, setAttribute() {} }),
            querySelector: () => ({ style: {} })
        },
        window: {
            createSquadArcadeIntro: () => ({ start() {}, setRuntimeReady() { shown.push('intro-ready') } }),
            requestIdleCallback: callback => idle.push(callback)
        },
        Image: class {
            set src(url) {
                loads.push({ url, load: () => this.onload(), fail: () => this.onerror() })
            }
        },
        Math: Object.assign(Object.create(Math), { random: () => 0.5 }),
        console: { warn: (...args) => warnings.push(args) },
        setInterval: (callback, delay) => intervals.push({ callback, delay }),
        setTimeout: callback => timeouts.push(callback),
        ipcRenderer: {
            on: (event, callback) => { assert.equal(event, 'distributionIndexDone'); distributionDone = callback },
            send() {}
        },
        isDev: false,
        loggerAutoUpdater: { info() {} },
        prepareSettings() {},
        updateSelectedServer() {},
        refreshServerStatus() {},
        loginOptionsCancelEnabled() {},
        $: selector => ({
            show: () => shown.push(selector),
            fadeOut: (_time, callback) => callback(),
            fadeIn: (_time, callback) => fades.push({ selector, complete: () => callback?.() })
        })
    }
    runInNewContext(binder, context)
    return {
        root, distroUrl, body, intervals, idle, fades, loads, initialized, shown, warnings, finishAuth, rejectAuth,
        authCalls: () => authCalls,
        syncCalls: () => syncCalls,
        ready: () => ready(),
        switchView: (...args) => context.switchView(...args),
        async start() {
            await ready()
            await distributionDone(undefined, true)
            timeouts.shift()?.()
        }
    }
}

test('renderer selects one background per launch without a timer and skips failed images', async () => {
    const urls = ['file:///one.jpg', 'file:///two.jpg', 'file:///three.jpg']
    const ui = renderer({ urls })
    await ui.ready()
    await ui.ready()
    assert.deepEqual(ui.initialized, [[ui.root, ui.distroUrl]])
    assert.equal(ui.loads[0].url, urls[1])
    assert.equal(ui.body.style.backgroundImage, undefined)
    ui.loads[0].fail()
    assert.equal(ui.loads[1].url, urls[2])
    ui.loads[1].load()
    assert.match(ui.body.style.backgroundImage, /three\.jpg/)
    assert.equal(ui.intervals.length, 0)
    assert.equal(ui.loads.length, 2)
    const broken = renderer({ urls })
    await broken.ready()
    for(let i = 0; i < urls.length; i++) broken.loads[i].fail()
    assert.ok(bundled.includes(broken.loads[3].url))
    broken.loads[3].load()
    assert.ok(broken.body.style.backgroundImage.includes(broken.loads[3].url))
    assert.deepEqual(urls, ['file:///one.jpg', 'file:///two.jpg', 'file:///three.jpg'])
})

test('renderer retains its default style if initialization and all bundled images fail', async () => {
    const error = new Error('cannot read backgrounds')
    const ui = renderer({ initError: error })
    await ui.start()
    assert.deepEqual(ui.shown, ['#main'])
    assert.equal(ui.loads[0].url, bundled[1])
    for(let i = 0; i < 3; i++) ui.loads[i].fail()
    assert.deepEqual(ui.loads.map(load => load.url), [bundled[1], bundled[2], bundled[0]])
    assert.ok(!ui.body.style.backgroundImage)
    assert.equal(ui.warnings[0][1], error)
})

test('renderer syncs once from idle only after the startup landing and auth complete', async () => {
    const error = new Error('remote unavailable')
    const ui = renderer({ sync: () => Promise.reject(error) })
    await ui.start()
    assert.equal(ui.authCalls(), 1)
    assert.deepEqual(ui.shown, ['#main'])
    assert.equal(ui.fades[0].selector, landing)
    ui.fades[0].complete()
    assert.equal(ui.idle.length, 0)
    ui.finishAuth(true)
    await flush()
    assert.equal(ui.idle.length, 1)
    assert.equal(ui.syncCalls(), 0)
    await ui.idle.shift()()
    await flush()
    assert.equal(ui.syncCalls(), 1)
    assert.equal(ui.warnings[0][1], error)
    await ui.ready()
    ui.switchView(landing, landing, 0, 0)
    await flush()
    await ui.fades[1].complete()
    assert.equal(ui.idle.length, 0)
    assert.equal(ui.initialized.length, 1)
})

test('renderer waits for landing after the intro or first login and preserves other view callbacks', async () => {
    for(const loggedIn of [true, false]) {
        const ui = renderer({ loggedIn, intro: true })
        await ui.start()
        assert.deepEqual(ui.shown, ['#main', 'intro-ready'])
        if(loggedIn) ui.rejectAuth(new Error('startup auth unavailable'))
        await flush()
        assert.equal(ui.idle.length, 0)
        assert.equal(ui.authCalls(), Number(loggedIn))
        const calls = []
        ui.switchView('#welcomeContainer', login, 0, 0, () => calls.push('out'), () => calls.push('in'))
        await flush()
        assert.deepEqual(calls, ['out'])
        await ui.fades[0].complete()
        assert.deepEqual(calls, ['out', 'in'])
        assert.equal(ui.idle.length, 0)
        ui.switchView(login, landing, 0, 0)
        await flush()
        assert.equal(ui.idle.length, 0)
        await ui.fades[1].complete()
        assert.equal(ui.idle.length, 1)
        await ui.idle.shift()()
        assert.equal(ui.syncCalls(), 1)
        if(loggedIn) assert.equal(ui.warnings[0][1].message, 'startup auth unavailable')
    }
})
