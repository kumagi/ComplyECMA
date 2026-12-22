/*---
description: jillclimb reflect_builtin::proxy::key_list_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let target = Object.freeze({ x: 1 });\nlet r = Proxy.revocable(target, {\n  get ownKeys() {\n    r.revoke();\n    return () => [\"x\"];\n  },\n});\nlet keys = Reflect.ownKeys(r.proxy);\ntry {\n  Reflect.ownKeys(r.proxy);\n  false;\n} catch (e) {\n  e instanceof TypeError && keys.length === 1 && keys[0] === \"x\";\n}\n"), "true");

;__ce.end(undefined);
