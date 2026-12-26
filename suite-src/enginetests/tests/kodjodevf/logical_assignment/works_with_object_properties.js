/*---
description: js_interpreter logical_assignment::works_with_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          const obj = { a: 1, b: 0 };
          obj.a &&= 100;
          obj.b &&= 100;
          checkEval([obj.a, obj.b], "100,0");
        
});

testCase(1, function () {
          const obj = { a: null, b: undefined, c: 0 };
          obj.a ??= 'default';
          obj.b ??= 'default';
          obj.c ??= 'default';
          checkEval([obj.a, obj.b, obj.c], "default,default,0");
        
});

;__ce.end(undefined);
