/*---
description: lumen tests::reflect_completeness
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Reflect.apply(Math.max, null, {length:2, 0:3, 1:9})
;
var s=Symbol(); var o={}; o.b=1;o[2]=1;o.a=1;o[0]=1;o[1]=1;o[s]=1; var k=Reflect.ownKeys(o); checkEval(k.slice(0,5).join(','), "0,1,2,b,a");
checkEval(Reflect.get({get x(){return this.v;}}, 'x', {v:42}), "42");
var a={},b=Object.create(a); checkEval(Reflect.setPrototypeOf(a,b), "false");
var t=false; try{Reflect.has(new Proxy({},{has(){throw new TypeError();}}),'x');}catch(e){t=e instanceof TypeError;} checkEval(t, "true");
checkEval(Reflect.getOwnPropertyDescriptor(new Proxy({a:1},{}), 'a').value, "1");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Reflect.apply(Math.max, null, 5)
});
});

;__ce.end(undefined);
