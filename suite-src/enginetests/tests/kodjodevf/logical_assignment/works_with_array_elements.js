/*---
description: js_interpreter logical_assignment::works_with_array_elements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          const arr = [1, 0, '', 'hello'];
          arr[0] &&= 99;
          arr[1] &&= 99;
          arr[2] &&= 99;
          arr[3] &&= 'world';
          checkEval(arr, "99,0,,world");
        
});

testCase(1, function () {
          const arr = [0, 1, false, true, ''];
          arr[0] ||= 'zero';
          arr[1] ||= 'one';
          arr[2] ||= 'was false';
          arr[3] ||= 'was true';
          arr[4] ||= 'empty';
          checkEval(arr, "zero,1,was false,true,empty");
        
});

testCase(2, function () {
          const arr = [null, undefined, 0, false, ''];
          arr[0] ??= 'null';
          arr[1] ??= 'undefined';
          arr[2] ??= 'zero';
          arr[3] ??= 'false';
          arr[4] ??= 'empty';
          checkEval(arr, "null,undefined,0,false,");
        
});

;__ce.end(undefined);
