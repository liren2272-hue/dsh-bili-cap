# @local/dsh-bili-cap

Raises billion-context's silent-direct body cap from 8 MiB to 24 MiB by
setting `process.env.BILI_SILENT_DIRECT_MAX_MB=24` in the shared DSH host
Node process at plugin load time.

## Mechanism

billion-context's gate (`dist/chunks/bili-EGGH6GYG.js`) reads the variable at
request time via `silentDirectBodyCapBytes()`:
```js
var MAX_SILENT_DIRECT_BODY_BYTES = 8*1024*1024;
function silentDirectBodyCapBytes() {
  const mb = Number(process.env.BILI_SILENT_DIRECT_MAX_MB ?? "");
  return Number.isFinite(mb) && mb>0 ? Math.floor(mb*1024*1024) : MAX_SILENT_DIRECT_BODY_BYTES;
}
```
Because cordis plugins and billion-context run in the same host process and
share `process.env`, setting it in `apply()` takes effect immediately with no
OS environment refresh and no DSH restart beyond the normal plugin load.

Registers no HTTP route and no service, so it cannot trigger the HTTP 503
request-guard issue that affected dsh-environment-tray.

## Icon

`icon.svg` — 36×36 自包含 SVG（无 script/style/foreignObject），通过
`exports["./icon"]` 暴露，并列入 `files` 随包发布。

