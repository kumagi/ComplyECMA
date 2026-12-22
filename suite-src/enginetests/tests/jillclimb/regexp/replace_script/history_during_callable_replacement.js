/*---
description: jillclimb regexp::replace_script::history_during_callable_replacement
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test(direct) {
  const re = /(.)/g;
  let log = "";
  function replace(match, capture, index) {
    log += RegExp.$1;
    if (index === 0)
      return {
        toString() {
          /(q)/.exec("q");
          re.lastIndex = 9;
          return capture;
        },
      };
    return capture;
  }
  const value = direct
    ? re[Symbol.replace]("aB", replace)
    : "aB".replace(re, replace);
  return value === "aB" && log === "Bq" && RegExp.$1 === "q"
    && re.lastIndex === 9;
}
checkEval(test(true) && test(false), "true");


;__ce.end(undefined);
