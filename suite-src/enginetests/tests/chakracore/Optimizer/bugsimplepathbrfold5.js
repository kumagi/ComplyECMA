/*---
description: chakracore Optimizer/bugsimplepathbrfold5.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
function test0() {
  var loopCount = 0;

  var func2 = function() {
    var a = 1.1;
    for (var i = 0; a && i < 2; ++i) {
      loopCount++;
      a *= undefined;
    }
  };
 
  for (let i = 0; i < 2; i++) {
    func2();
  }

  return loopCount === 2;
};

if (test0() && test0() && test0()) {
  print('Passed');
} else {
  print('Failed');
}

;__ce.end(undefined);
