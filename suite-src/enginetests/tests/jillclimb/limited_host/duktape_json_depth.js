/*---
description: jillclimb limited_host::duktape_json_depth
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.parse("{\"v\":1}", (k, v) => k === "v" ? 42 : v).v, "42");


;__ce.end(undefined);
