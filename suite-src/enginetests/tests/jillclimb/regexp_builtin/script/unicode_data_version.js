/*---
description: jillclimb regexp_builtin::script::unicode_data_version
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let rejected = false;
try {
  eval("var \u{2b81e}");
} catch (error) {
  rejected = error instanceof SyntaxError;
}
checkEval(rejected && /^\p{ID_Start}$/u.test("\u{2b81d}")
  && !/^\p{ID_Start}$/u.test("\u{2b81e}")
  && /^\p{Assigned}$/u.test("\u20c1")
  && /^\p{Unassigned}$/v.test("\u0558")
  && "\u0558".normalize("NFKC") === "\u0558"
  && "\u0277".toUpperCase() === "\u0277", "true");


;__ce.end(undefined);
