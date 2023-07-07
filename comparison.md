# import maps vs Module Federation (кратко)

| Критерий | Import map shell | Module Federation |
|----------|------------------|-------------------|
| Деплой | Один origin или прокси путей | Host + remote (+ CORS) |
| Runtime | Нативный ESM | Webpack runtime + `remoteEntry` |
| Shared deps | Руками в import map | `shared` / singleton |
| Ленивая загрузка | `import()` одного файла | Динамический consume remote |
| Когда хватит | 2–3 модуля, одна команда | Независимые релизы remote |

Версии **@originjs/vite-plugin-federation** в 2022 я бы не ставил «по умолчанию» — сначала import map или MF Webpack 5 (#51).