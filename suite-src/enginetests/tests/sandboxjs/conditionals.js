/*---
description: SandboxJS conditionals
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((function () {
let ok = true; false ? ok = false : ok; return ok
})(), "true");
});

testCase(2, function () {
checkEval((function () {
if (true) { return true; } else return false
})(), "true");
});

testCase(3, function () {
checkEval((function () {
let a = false; if (a) { return false; } else return true
})(), "true");
});

testCase(4, function () {
checkEval((function () {
let a = null; if (a?.a) { return false; } else return true
})(), "true");
});

testCase(5, function () {
checkEval((function () {
if (false) return true; else if (false) {return true} else return false
})(), "false");
});

testCase(6, function () {
checkEval((function () {
if (false) { return true; } else return false
})(), "false");
});

testCase(7, function () {
checkEval((function () {
if (false) return true; return false
})(), "false");
});

testCase(8, function () {
checkEval((function () {
if (true) {
  if (false)
    if (true)
      if (false)
        return 1
      else if (true)
        return 2
      else
        return 3
    else
      return 4
  else if (true)
    if (false)
      return 5
    else if (true)
      return 6
    else
      return 7
  else
    return 8
} else if (true)
  return 9;
})(), "6");
});

;__ce.end(undefined);
