/*---
description: jillclimb regexp::replace_script::frozen_pattern
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = new RegExp("(?<a>a)|(?<b>b)", "dgv");
let seen = "", prev, good = true;
const out = "🐛ba".replaceAll(re, function(word, a, b, i, input, groups) {
  good = good && groups !== prev && input === "🐛ba"
    && a === groups.a && b === groups.b;
  prev = groups;
  seen += i + word;
  if (i === 2) {
    good = good && re.lastIndex === 0;
    re.compile("z", "i");
    re.lastIndex = 18;
  }
  return "$&" + word;
});
checkEval(good && out === "🐛$&b$&a" && seen === "2b3a" && re.lastIndex === 18, "true");


;__ce.end(undefined);
