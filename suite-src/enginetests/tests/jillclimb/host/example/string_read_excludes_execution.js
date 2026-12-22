/*---
description: jillclimb host::example::string_read_excludes_execution
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"\\ud800\\u{1f600}\";\n"), "\ud800\ud83d\ude00");

;__ce.end(undefined);
