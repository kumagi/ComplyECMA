/*---
description: qjs resize_array_buffer_index_valueOf.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
const buffer = new ArrayBuffer(4, {maxByteLength: 8});
const array = new Int8Array(buffer);
const index = {
    valueOf() {
        buffer.resize(6);
        return 4;
    },
};
assert(array.at(index), undefined);

;__ce.end(undefined);
