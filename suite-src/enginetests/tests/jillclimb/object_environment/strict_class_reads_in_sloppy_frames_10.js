/*---
description: jillclimb object_environment::strict_class_reads_in_sloppy_frames_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let o = {\n  n: 1,\n  get [Symbol.unscopables]() {\n    delete this.n;\n  },\n};\nwith (o) typeof n === \"undefined\";\n"), "true");

;__ce.end(undefined);
