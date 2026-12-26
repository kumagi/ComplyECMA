/*---
description: echojs promise1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict, async]
---*/
// generator: esm
// skip-if: runloop_impl == 'noop'

Promise.resolve(5).then((value) => {
    console.log(value);
});

;__ce.end("5\n", $DONE);
