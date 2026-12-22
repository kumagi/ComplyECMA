/*---
description: jillclimb heap::restore::nested_segment_cursor
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cluster = "\ud83d\ude00\ufe0f";
const input = "\r\n" + cluster + "\ud800";
const parts = new Intl.Segmenter("en").segment(input);
const cursor = parts[Symbol.iterator](), alias = cursor;
const first = cursor.next().value;
first.index = 99;
let log = "";
const index = {
  [Symbol.toPrimitive](hint) {
    log += hint;
    const inner = parts.containing({
      valueOf() {
        log += alias.next().value.index;
        return 3;
      },
    });
    return inner.segment === cluster && inner.index === 2 ? -0 : 3;
  },
};
checkEval(first.segment === "\r\n" && first.input === input, "true");


;__ce.end(undefined);
