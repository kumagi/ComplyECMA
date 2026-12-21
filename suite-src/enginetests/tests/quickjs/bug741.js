/*---
description: qjs bug741.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
while (1) label: break

var i = 0
while (i < 3) label: {
    if (i > 0)
        break
    i++
}
assert(i, 1)

for (;;) label: break

for (i = 0; i < 3; i++) label: {
    if (i > 0)
        break
}
assert(i, 1)

;__ce.end(undefined);
