# Modernización tecnológica del MCSquad Launcher

**Estado: pendiente de validación funcional y multiplataforma.** La rama local `feature/technology-upgrade` conserva la versión de aplicación **1.1.10**, el identificador, los nombres de producto y artefactos, las rutas de datos y los formatos NSIS, DMG y AppImage. En macOS el mínimo pasa a **macOS 13 Ventura**; se mantienen Intel y Apple Silicon. El launcher desempaquetado para Windows x64 abre y alcanza la pantalla principal con la distribución de Firebase. No se creó un tag, no se publicó una release, no se hizo push y no se fusionó con `master`. No se añadió firma, SignPath, AppX, MSIX ni Microsoft Store.

## 1. Línea base

- Repositorio: [wally720/MCSquad](https://github.com/wally720/MCSquad). Base: `origin/master` verificado con fetch, commit `8c61e35e08f77320f707763ad14b904fc47f74b9`. La rama local `master` estaba atrasada. La rama que estaba abierta antes de comenzar permaneció intacta; su commit de corrección del avatar ya estaba incluido en la base. No había cambios rastreados sin commit.
- Entorno local inicial: Windows x64 (build 26300), Node 24.22.1 y npm 12.2.1; el proyecto y CI pedían Node 22. `npm ci` y `npm run lint`: PASS. npm advirtió sobre el engine, paquetes obsoletos y el bloqueo de scripts de Electron y electron-winstaller. No había script de pruebas automatizadas.
- Empaquetado original NSIS: **FAIL** al extraer enlaces simbólicos de `winCodeSign 2.6.0` por privilegios insuficientes. El ejecutable desempaquetado ya generado abrió, renderizó EJS y pudo importar Skinview3D y Anime.js.
- Auditoría base: **32 entradas** (1 crítica, 25 altas, 6 moderadas), incluidas alertas indirectas. Los conteos no equivalen a CVE únicos ni miden por sí solos exposición en runtime.

### Arquitectura revisada

| Área | Puntos de entrada y dependencias |
|---|---|
| Proceso principal | `index.js`: BrowserWindow, EJS sobre `file:`, Electron Remote, IPC, navegador de autenticación y Electron Updater. |
| Inicio y distribución | `preloader.js`, `distromanager.js`, `configmanager.js`: perfil persistido, caché y catálogo de Firebase mediante Helios. |
| Identidad | `authmanager.js` y los handlers de `index.js`: Microsoft, Xbox/XSTS y Minecraft. No se modificaron. |
| Juego | `landing.js`, `processbuilder.js`, `dropinmodutil.js`: Java, librerías nativas, validación/descarga, mods y proceso de juego separado. |
| Interfaz | EJS/CSS, scripts clásicos que comparten el contexto del renderer, jQuery, Anime.js y Skinview3D/Three.js. `discordwrapper.js` usa el cliente RPC existente. |
| Distribución binaria | `electron-builder.yml`, `dev-app-update.yml` y `.github/workflows/build.yml`: ASAR, recursos Java, NSIS x64, DMG x64/arm64, AppImage y manifiestos. Se conservó la inclusión explícita de módulos Three.js en ASAR. |

## 2. Inventario y decisiones

Consulta: 29 de noviembre de 2026. Las versiones iniciales de paquetes son las resueltas en el lock, no los rangos del manifiesto. «Estable» se verificó contra npm y, para herramientas principales, las publicaciones de los mantenedores. En Builder/Updater se usaron los parches estables de la rama v26, aunque su etiqueta `latest` en npm iba por detrás.

| Tecnología | Inicio | Estable consultada | Resultado y compatibilidad |
|---|---:|---:|---|
| Node de compilación | 22.x declarado | 26.13.1 LTS | **26.13.1**, fijado en `.nvmrc`. Independiente del Node embebido de Electron. |
| npm | 12.2.1 local; no fijado por el repositorio | 12.2.3 | **12.2.3**, fijado en manifiesto y CI; solo se aprueba el script de `electron-winstaller@5.4.0`. |
| Electron | 39.2.7 | 45.5.0 | **45.5.0**. Se acepta abandonar macOS 12 Monterey para adoptar la estable más reciente; se mantienen los DMG Intel y Apple Silicon. Electron 44 también retiró el soporte oficial del escritorio Unity en Linux. |
| Electron Remote | 2.1.3 | 2.1.4 | **2.1.4**; peer compatible. No se cambió la arquitectura IPC. |
| Electron Builder | 26.4.0 | 26.18.1 | **26.18.1**; actualiza herramientas de empaquetado y evita el problema inicial de extracción en las pruebas intermedias. |
| Electron Updater | 6.7.3 | 6.8.12 | **6.8.12**; se conservan proveedor, canal y lógica de comparación de versiones. |
| Helios Core | 2.3.0 | 2.3.0 | Sin cambio; mantiene los módulos CommonJS de auth, Java, descargas y distribución. |
| Helios Distribution Types | 1.3.0 | 1.3.0 | Sin cambio; mismo esquema del catálogo del launcher. |
| EJS | 3.1.10 | 7.0.2 | **7.0.2** en runtime. Se verificó la misma salida de la plantilla principal con los mismos datos. El EJS 3 interno de Builder sigue aislado en desarrollo. |
| EJS Electron | 3.0.0 | 3.0.0 | Sin cambio de adaptador. Su rango declara EJS 3; override acotado a este adaptador, cubierto por el ensayo de plantillas y el arranque real. |
| jQuery | 3.7.1 | 4.1.0 | **4.1.0**; sigue cargando en el renderer clásico; no se encontraron usos de los helpers retirados en la guía v4. |
| Anime.js | 4.3.0 | 4.5.0 | **4.5.0**; misma API de animación usada en el launcher; peers 3D opcionales compatibles. |
| Skinview3D | 3.4.2 | 3.4.2 | Sin cambio. Se preserva la carga de Three.js y la ruta alternativa a imagen estática. |
| Three.js (transitiva) | 0.156.1 | 0.187.0 | **0.156.1**; Skinview3D 3.4.2 requiere `^0.156.0`. No se fuerza otro mayor efectivo de la serie 0.x ni se cambia el conjunto de módulos empaquetados. |
| @types/three (transitiva) | 0.156.0 | Ligada a Three.js | **0.156.0**, requerida por Skinview3D. |
| Discord RPC Patch | 4.0.1 | 4.0.1 | Sin sustitución; se actualizó su `ws` a 7.5.14 dentro del rango compatible. Falta sesión de Discord para comprobar presencia real. |
| Got | 11.8.6 | 16.2.0 | Eliminada solo la declaración directa sin consumidores; **11.8.6** sigue instalada por Helios Core. Got 11 no se mantiene y la rama moderna es ESM; forzar el cambio rompería el contrato de Helios. |
| Adm-Zip | 0.5.16 | 0.6.1 | **0.6.1**; corrige avisos y conserva `getEntries()` y `getData()`. |
| FS Extra | 11.3.3 | 11.4.1 | **11.4.1** directo; mismo CommonJS. Tooling y Updater conservan sus rangos propios. |
| Semver | 7.7.3 | 7.8.6 | **7.8.6** directo; la comparación de versiones no cambió. Updater mantiene su propio rango. |
| TOML | 3.0.0 | 5.0.1 | **5.0.1**; respeta `parse(Buffer)`; ambos archivos locales produjeron datos equivalentes a la versión anterior. |
| Lodash Merge | 4.6.2 | 4.6.2 | Sin cambio; el paquete modular no tiene una versión superior. Combinación de traducciones preservada. |
| GitHub Syntax Dark | 0.5.0 | 0.5.0 | Sin cambio; npm lo marca sin mantenimiento. Reemplazarlo podría alterar el estilo de la consola. |
| ESLint | 9.39.2 | 10.16.0 | **10.16.0**; dos inicializaciones muertas retiradas; excepción mínima para bindings escritos desde otros scripts clásicos. |
| @eslint/js / globals | 9.39.2 / 14.0.0 indirectos | 10.0.1 / 17.14.0 | **10.0.1 / 17.14.0** declarados directamente porque el archivo de configuración ya importaba ambos. |
| ESLint Stylistic | 5.6.1 | 6.0.1 | **6.0.1**, par compatible con ESLint 10. Se conservó el estilo; Git entrega JS con CRLF también fuera de Windows. |
| GitHub Actions | checkout/setup-node/setup-python v6 | 7.0.1 / 7.1.0 / 7.1.0 | Versiones exactas y matriz existente. Python se acota a **3.14**; local 3.14.7. |

El lock pasa de 477 a 432 entradas no raíz. Se revisaron el árbol resuelto, los requisitos/peers, los scripts de instalación y los avisos transitivos; se refrescaron las ramas compatibles de `ws`, `js-yaml` y `brace-expansion`. No se añadió ninguna prerelease: `postject@1.0.0-alpha.6` ya existía en el árbol de desarrollo de Windows a través de Electron Windows Sign y no dispone de versión estable publicada.

## 3. Secuencia e incompatibilidades

1. **Toolchain y empaquetado:** Node LTS/npm, aprobación por versión para los scripts que todavía existían, Builder y Updater. Se distribuyó el cambio junto porque el empaquetador original ya fallaba en este equipo.
2. **Electron y Remote:** se probó 45.5.0 con paquete y arranque. Se evaluó 43.8.13 para mantener Monterey, pero se descartó esa restricción tras la confirmación del usuario. Se retiró la autorización de postinstall de Electron cuando dejó de ser necesaria.
3. **Runtime:** se agruparon los cambios de plantilla, parser y visualización; Helios quedó sin cambios. `npm test` prueba el motor EJS que resuelve realmente el adaptador y la API ZIP consumida por el launcher, sin framework adicional.
4. **ESLint y transitivas:** reglas nuevas identificaron inicializaciones que nunca se leían y bindings entre etiquetas `script` que no se pueden resolver analizando un archivo aislado. Solo se corrigieron esos casos; no se ajustó la lógica de autenticación, descargas ni pantallas.
5. **CI:** instalación y versión de npm reproducibles, lint y tests en la matriz. Una compilación de rama usa `--publish never`; la ruta ya existente para tags `v*` quedó separada, y solo ese paso recibe `GH_TOKEN`. No se ejecutó la ruta de publicación.

## 4. Pruebas

**Windows final: PASS para la generación de NSIS, blockmap y metadatos.** Se generaron `MCSquad-Launcher-setup-1.1.10.exe`, su `.blockmap` y `latest.yml`. Se comprobó SHA-512 y tamaño (139 464 394 bytes); el blockmap v2 se pudo decodificar (6 654 bloques). El `app-update.yml` empaquetado conserva GitHub, propietario `wally720`, repositorio `MCSquad` y caché `mcsquadlauncher-updater`. Dos intentos intermedios fallaron con `spawn UNKNOWN` al ejecutar el generador de desinstalador: eventos 3033/3077 de Code Integrity. La compilación final pasó sin cambiar la política del host.

| Prueba final | Estado | Evidencia o límite |
|---|---|---|
| Instalación limpia de dependencias | PASS | `npm ci` con Node 26.13.1/npm 12.2.3 en el checkout principal y en un worktree limpio. |
| Lint y pruebas unitarias | PASS | ESLint 10; 2 pruebas locales de EJS/TOML y Adm-Zip. |
| Validación estática del workflow | PASS | `actionlint 1.7.12`; no equivale a ejecutar los runners. |
| Empaquetado Windows x64 y arranque | PASS | `--dir --publish never`; proceso principal, preload, renderer y carga de módulos del avatar desde ASAR. |
| Distribución Firebase y selección predeterminada | PASS | Perfil nuevo, catálogo real cargado y resolución de `AxiosMC-1.21.1`. |
| Cambio entre servidores | BLOCKED | El catálogo consultado solo ofreció una instancia. |
| Interfaz inicial | PASS | Se renderizó EJS local, llegó a la vista principal y se verificaron jQuery/Electron Remote. Se omitió la intro y apareció el botón Microsoft. No es una auditoría visual de todas las pantallas. |
| Configuración de RAM y conservación de configuraciones | PASS | Se guardó RAM mínima/máxima de 2G/4G en un perfil temporal con el ejecutable base; el final leyó ambos valores y el mismo servidor. No se probó su efecto en una JVM. |
| Render 3D de skin de prueba | PASS | El ASAR final instanció Skinview3D, cargó una textura de prueba local y renderizó WebGL con WalkingAnimation. El driver emitió X4713 en el shader y el render continuó. |
| Skin remota de una cuenta real | BLOCKED | Sin sesión real; tampoco se verificaron todas las GPU. |
| Audio de introducción (archivo y reproducción explícita) | PASS | Ambos ejecutables leyeron y reprodujeron el mismo WAV en una prueba aislada. Se observó un aviso de reproducción en una transición rápida de la intro; no se certificó la reproducción automática en todas las sesiones. |
| Instalación limpia desde NSIS en Windows | BLOCKED | El equipo tiene MCSquad 1.1.10 instalado. No se sobrescribió ni se dispuso de una VM desechable. |
| Inicio Microsoft, Xbox Live, XSTS, Minecraft; renovación, persistencia, cambio de cuenta y cierre de sesión | BLOCKED | No se usó una cuenta real ni se simularon credenciales para validar autenticación. |
| Descarga de Minecraft, instalación/detección de Java, actualización de mods, validación de archivos y ejecución del juego | BLOCKED | Pendiente recorrido integral con cuenta real, catálogo y entorno de juego de pruebas; la prueba ZIP no lo sustituye. |
| Discord Rich Presence | BLOCKED | Sin sesión de Discord disponible para una validación integral. |
| Actualización automática desde una versión anterior | BLOCKED | No hubo una actualización de extremo a extremo con versión superior, feed controlado e instalación previa. La versión del launcher sigue siendo 1.1.10. |
| DMG macOS Intel/Apple Silicon, AppImage Linux x64 y sus metadatos | BLOCKED | Host Windows sin macOS, WSL ni Docker; la matriz remota no se ejecutó. |
| Ausencia de nuevas regresiones | BLOCKED | No se observaron regresiones funcionales en los recorridos PASS; no hay cobertura suficiente para afirmarlo de toda la app. |

## 5. Seguridad y riesgos residuales

- Resultado final de `npm audit`: **6 entradas moderadas, 0 altas y 0 críticas**. `npm audit --omit=dev`: **0 entradas**. Esto no sustituye revisar advisories de Chromium/Electron (Electron se empaqueta a pesar de figurar como devDependency).
- Las alertas de Electron 39, Adm-Zip, TOML, utilidades de actualización, `tar`, `js-yaml` y `ws` dejaron de aparecer en la auditoría. Ejemplos: [tar](https://github.com/advisories/GHSA-34x7-hfp2-rc4v), [TOML](https://github.com/advisories/GHSA-82x6-q7mm-w9cf), [ws](https://github.com/advisories/GHSA-96hv-2xvq-fx4p).
- El aviso restante es [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) de `minimatch`, con cinco entradas derivadas de Builder. `app-builder-lib` usa v10 y `@electron/universal` usa v9; la remediación requiere v11.0.1 o posterior. No se forzó una versión fuera de rango en el empaquetado macOS ni se aceptó el downgrade de Builder que sugiere npm. Revisar cuando lo incorpore upstream o se pueda ensayar en ambos macOS.
- Riesgos preexistentes: renderer con Node/Remote y sin aislamiento de contexto, Got 11 sin soporte y varios paquetes de tooling deprecados (p. ej. glob 7, rimraf 2, boolean). No se rediseñaron IPC, almacenamiento de credenciales ni la seguridad de Electron.
- macOS: la configuración histórica genera **solo DMG**. [Electron Builder v26](https://www.electron.build/v26/docs/mac/) documenta los requisitos de ZIP y firma para el actualizador nativo; no se añadieron como parte de esta tarea. Linux AppImage incorpora su mapa en el artefacto. Con Electron 45 se requiere Ventura o posterior. Revisar el [calendario oficial de Electron](https://www.electronjs.org/docs/latest/tutorial/electron-timelines) antes de cualquier release.

## 6. Compilar y revertir

Con el Node fijado en `.nvmrc` y Python 3.14 si lo requiere el entorno de compilación:

```sh
npm install --global npm@12.2.3
npm ci
npm run lint
npm test
npm start
# Compilar solo el destino del host, sin publicar:
npm run dist:win -- --publish never
npm run dist:mac -- --publish never
npm run dist:linux -- --publish never
```

En PowerShell, usar `npm.cmd` para pasar literalmente el separador `--`; en Windows, `npm.cmd run dist:win -- --dir --publish never` permite comprobar el ejecutable sin instalarlo. Para validar NSIS completo usar un runner que pueda ejecutar el generador temporal de desinstalador según su política de seguridad. No se necesita cambiar esa política en el equipo local.

Para comparar o reconstruir la versión anterior sin perder archivos: `git worktree add --detach ../launcher-baseline 8c61e35`; usar el Node 22 de la base dentro de ese worktree y una carpeta de perfil separada. Si se necesita revertir en una rama compartida, aplicar `git revert` a los commits de modernización del más reciente al más antiguo, restaurar Node y npm acordes con la base y repetir la instalación limpia. No borrar ni restaurar perfiles reales mediante Git.

### Fuentes oficiales

- [Node 26.13.1 LTS](https://nodejs.org/en/blog/release/v26.13.1), [npm 12.2.3](https://github.com/npm/cli/releases/tag/v12.2.3) y [política de scripts de npm](https://docs.npmjs.com/cli/commands/npm-install-scripts/).
- [Electron 43.8.13](https://github.com/electron/electron/releases/tag/v43.8.13), [Electron 45.5.0](https://github.com/electron/electron/releases/tag/v45.5.0), [rupturas de Electron](https://www.electronjs.org/docs/latest/breaking-changes/) y [Remote](https://github.com/electron/remote/releases).
- [Builder 26.18.1](https://github.com/electron-userland/electron-builder/releases/tag/electron-builder@26.18.1), [Updater 6.8.12](https://github.com/electron-userland/electron-builder/releases/tag/electron-updater@6.8.12) y [autoactualización v26](https://www.electron.build/v26/docs/features/auto-update/).
- [Helios Core](https://github.com/dscalzi/helios-core), [Helios Distribution Types](https://github.com/dscalzi/helios-distribution-types), [Got](https://github.com/sindresorhus/got), [Discord RPC](https://github.com/discordjs/RPC).
- [EJS](https://github.com/mde/ejs), [EJS Electron](https://github.com/bowheart/ejs-electron), [jQuery 4](https://jquery.com/upgrade-guide/4.0/), [Anime.js](https://github.com/juliangarnier/anime/releases/tag/v4.5.0), [Skinview3D](https://github.com/bs-community/skinview3d), [Three.js](https://github.com/mrdoob/three.js/releases).
- [Adm-Zip](https://github.com/cthackers/adm-zip), [FS Extra](https://github.com/jprichardson/node-fs-extra), [TOML](https://www.npmjs.com/package/toml), [Semver](https://github.com/npm/node-semver), [Lodash](https://github.com/lodash/lodash).
- [Migración ESLint 10](https://eslint.org/docs/latest/use/migrate-to-10.0.0), [Stylistic](https://github.com/eslint-stylistic/eslint-stylistic/releases), [checkout](https://github.com/actions/checkout/releases/tag/v7.0.1), [setup-node](https://github.com/actions/setup-node/releases/tag/v7.1.0) y [setup-python](https://github.com/actions/setup-python/releases/tag/v7.1.0).
- [Registro npm](https://registry.npmjs.org/): versiones estables publicadas, rangos, engines, peers y estado de deprecación del inventario completo.

**Conclusión:** la rama está lista para revisión técnica, no para declararla estable ni publicar. Antes de aprobarla, ejecutar la matriz hospedada sin publicar y validar instalador, actualización, autenticación real y lanzamiento de Minecraft.
