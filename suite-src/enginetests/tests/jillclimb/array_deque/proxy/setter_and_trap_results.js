/*---
description: jillclimb array_deque::proxy::setter_and_trap_results
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let log = \"\";\nlet proto = {\n  set 0(v) {\n    if (this !== obj) throw 1;\n    log += v;\n    return false;\n  },\n  set length(v) {\n    if (this !== obj) throw 2;\n    log += v;\n    return null;\n  },\n};\nlet obj = Object.create(proto);\nlet count = Array.prototype.push.call(obj, \"x\");\nlet proxy = new Proxy(obj, {\n  set(t, k, v, r) {\n    if (r !== proxy) throw 3;\n    log += k;\n    return 0;\n  },\n});\ntry {\n  Array.prototype.push.call(proxy, \"z\");\n  false;\n} catch (e) {\n  e instanceof TypeError && count === 1 && log === \"x10\";\n}\n"), "true");

;__ce.end(undefined);
