/*---
description: jillclimb vm_generator::close_in_private_class_key
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen = "";
function* events() {
  const value = "outer";
  try {
    for (;;) {
      try {
        const value = "inner";
        (class {
          #field;
          [yield value]() {}
        });
      } catch {}
    }
  } finally {
    seen += value;
  }
}
const it = events(), first = it.next(), last = it.return(42);
for (const event of events()) break;
checkEval(first.value === "inner" && last.done && last.value === 42
  && seen === "outerouter", "true");


;__ce.end(undefined);
