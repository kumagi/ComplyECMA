/*---
description: jint ShapeAddTransitionCacheTests::AChangeAfterWarmUpIsSeenByTheNextAdd
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function F(v){this.x=v} for(var i=0;i<20;i++)new F(i); var seen=[],s={set(v){seen.push(v)},configurable:true};
;
Object.defineProperty(F.prototype,'x',s)
;
var o=new F(42); checkEval(seen.join()+':'+Object.hasOwn(o,'x'), "42:false");
});

testCase(1, function () {
function F(v){this.x=v} for(var i=0;i<20;i++)new F(i); var seen=[],s={set(v){seen.push(v)},configurable:true};
;
Object.defineProperty(Object.prototype,'x',s)
;
var o=new F(42); checkEval(seen.join()+':'+Object.hasOwn(o,'x'), "42:false");
});

testCase(2, function () {
function F(v){this.x=v} for(var i=0;i<20;i++)new F(i); var seen=[],s={set(v){seen.push(v)},configurable:true};
;
Object.setPrototypeOf(F.prototype,Object.defineProperty(Object.create(null),'x',s))
;
var o=new F(42); checkEval(seen.join()+':'+Object.hasOwn(o,'x'), "42:false");
});

testCase(3, function () {
function F(v){this.x=v} for(var i=0;i<20;i++)new F(i); var seen=[],s={set(v){seen.push(v)},configurable:true};
;
Object.defineProperty(F.prototype,'x',{value:1})
;
var o=new F(42); checkEval(seen.join()+':'+Object.hasOwn(o,'x'), ":false");
});

testCase(4, function () {
function F(v){this.x=v} for(var i=0;i<20;i++)new F(i); var seen=[],s={set(v){seen.push(v)},configurable:true};
;
F.prototype.x=7
;
var o=new F(42); checkEval(seen.join()+':'+Object.hasOwn(o,'x'), ":true");
});

;__ce.end(undefined);
