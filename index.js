// Host half of @local/dsh-bili-cap.
//
// WHY: billion-context refuses to silently direct-send a model request whose
// body exceeds 8 MiB when it is not attributed to a bili-managed session,
// producing 422/502 on long sessions with inline images. The gate reads
// process.env.BILI_SILENT_DIRECT_MAX_MB at REQUEST TIME (verified in
// billion-context/dist/chunks/bili-EGGH6GYG.js: silentDirectBodyCapBytes()),
// so setting it once here in the host process raises the cap to 24 MiB.
//
// This plugin intentionally registers NO HTTP route and NO service: it only
// sets process.env in the shared host Node process (same process that loads
// billion-context), avoiding the HTTP 503 request-guard issue entirely.

export const name = 'dsh-bili-cap';
export const inject = [];

const KEY = 'BILI_SILENT_DIRECT_MAX_MB';
const DEFAULT_MB = '24';

export function apply(ctx) {
  const tag = '[dsh-bili-cap]';
  const log = (m) => { try { ctx.logger?.(name)?.info?.(`${tag} ${m}`); } catch {} };
  const desired = process.env[KEY] && Number(process.env[KEY]) > 0 ? process.env[KEY] : DEFAULT_MB;
  const before = process.env[KEY];
  process.env[KEY] = desired;
  const after = process.env[KEY];
  log(`pid=${process.pid} ${KEY}: ${before ?? '(unset)'} -> ${after} (cap=${Math.floor(Number(after) * 1024 * 1024)} bytes)`);
  try { process.stderr.write(`${tag} ${KEY}=${after} set in host process ${process.pid}\n`); } catch {}
}
