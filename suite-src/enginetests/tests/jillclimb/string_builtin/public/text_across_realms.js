/*---
description: jillclimb string_builtin::public::text_across_realms
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = String.fromCodePoint(0x1f600, 0xd800);
const text = String.raw({ raw: [s, "Iö"] }, "\0");
const parts = text.replaceAll("\0", ":").split(":");
checkEval(parts[0].concat(parts[1].toLocaleLowerCase("tr").normalize("NFD")), "\ud83d\ude00\ud800ıö");


;__ce.end(undefined);
