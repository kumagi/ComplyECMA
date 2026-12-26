/*---
description: ssrlive/javascript control_flow::test_while_loop_reinitializes_block_scoped_bindings
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = "a b"; let i = 0; let out = ""; while (i < s.length) { const c = s[i]; if (c === " ") { i = i + 1; continue; } out = out + c; i = i + 1; } checkEval(out, "ab");

;__ce.end(undefined);
