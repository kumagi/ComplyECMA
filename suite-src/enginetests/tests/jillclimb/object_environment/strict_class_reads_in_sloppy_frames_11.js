/*---
description: jillclimb object_environment::strict_class_reads_in_sloppy_frames_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("with ({}) {\n  class C {\n    [typeof n]() {}\n  }\n  typeof C.prototype.undefined === \"function\";\n}\n"), "true");

;__ce.end(undefined);
