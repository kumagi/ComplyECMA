/*---
description: jit basic/testCaseTypeMismatchBadness.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testCaseTypeMismatchBadness()
{
  for (var z = 0; z < 3; ++z)
  {
    switch ("")
    {
      default:
      case 9:
        break;

      case "":
      case {}:
        break;
    }
  }

  return "no crash";
}
assertEq(testCaseTypeMismatchBadness(), "no crash");

;__ce.end(undefined);
