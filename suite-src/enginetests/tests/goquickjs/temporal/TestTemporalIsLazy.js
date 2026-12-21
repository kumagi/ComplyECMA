/*---
description: go-quickjs TestTemporalIsLazy
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{\n        const before = Object.getOwnPropertyDescriptor(globalThis, \"Temporal\");\n        const first = Temporal;\n        const after = Object.getOwnPropertyDescriptor(globalThis, \"Temporal\");\n        [typeof before.get, \"value\" in before, first === Temporal,\n         typeof after.get, after.value === first].join(\",\")\n    }"), "undefined,true,true,undefined,true");

;__ce.end(undefined);
