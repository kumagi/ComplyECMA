/*---
description: jillclimb intl_builtin::embedding::unicode_in_isolated_realms
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const input = "A\u030a\u{10400}\ud800".normalize();
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const pieces = segmenter.segment(input);
const mid = pieces.containing(2);
const iterator = pieces[Symbol.iterator]();
const first = iterator.next();
const second = iterator.next();
const third = iterator.next();
checkEval(!first.done && first.value.segment === "\u00c5"
  && second.value.index === 1 && mid.segment === "\u{10400}"
  && mid.input === input && mid !== second.value
  && third.value.segment === "\ud800" && iterator.next().done, "true");


;__ce.end(undefined);
