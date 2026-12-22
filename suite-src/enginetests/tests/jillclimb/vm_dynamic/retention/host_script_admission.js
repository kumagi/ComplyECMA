/*---
description: jillclimb vm_dynamic::retention::host_script_admission
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let x = 42;\n{\n  let x = 0;\n  try {\n    script(\"let y = x; y\") === y && y;\n  } catch {\n    -1;\n  }\n}\n"), "-1");

;__ce.end(undefined);
