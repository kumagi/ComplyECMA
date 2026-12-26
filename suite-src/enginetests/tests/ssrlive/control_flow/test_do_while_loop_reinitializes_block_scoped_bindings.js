/*---
description: ssrlive/javascript control_flow::test_do_while_loop_reinitializes_block_scoped_bindings
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = "ab "; let i = 0; let out = ""; do { let c = s[i]; if (c === " ") { i = i + 1; continue; } out = out + c; i = i + 1; } while (i < s.length); checkEval(out, "ab");

;__ce.end(undefined);
