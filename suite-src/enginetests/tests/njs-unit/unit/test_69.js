/*---
description: njs unit::test_69
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var c = [];for (let i = 0; i < 2; i++) {    function g() {} g.x = i; c.push(g);} checkEval(c.map(f => f.x), "0,1");
});

testCase(1, function () {
var c = [];for (let i = 0; i < 2; i++) {    async function g() { return i; } c.push(g);} checkEval(c[0] === c[1], "false");
});

testCase(2, function () {
checkEval((function() {    { let r = g(); function g() { return 'ok'; } return r; }})(), "ok");
});

testCase(3, function () {
checkEval((function() {    {        function even(n) { return n == 0 || odd(n - 1); }        function odd(n) { return n != 0 && even(n - 1); }        return even(10);    }})(), "true");
});

testCase(5, function () {
var c = [], n = 3;while (n--) { c.push(() => v); let v = n; }checkEval(c.map(f => f()), "2,1,0");
});

testCase(6, function () {
var c = [];for (var i = 0; i < 2; i++) {    c.push(() => {        try { return v; } catch (e) { return 'tdz'; }    });    if (i == 0) continue;    let v = i;} checkEval(c.map(f => f()), "tdz,1");
});

testCase(7, function () {
var c = [];for (var i = 0; i < 3; i++) {    switch (i) { default: c.push(() => v); let v = i; }} checkEval(c.map(f => f()), "0,1,2");
});

testCase(8, function () {
var c = [];for (var i = 0; i < 3; i++) {    try { throw i; } catch (e) { c.push(() => e); }} checkEval(c.map(f => f()), "0,1,2");
});

testCase(9, function () {
var c = [];for (var i = 0; i < 3; i++) {    try { throw i; } catch (e) { c.push(() => e); } finally {}} checkEval(c.map(f => f()), "0,1,2");
});

testCase(10, function () {
var c = [];for (var m = 0; m < 2; m++) {    for (let a = () => b, b = m; c.push(a), false; ) {}} checkEval(c.map(f => f()), "0,1");
});

testCase(11, function () {
var c = [], objs = [{a: 1}, {b: 1}];for (var m = 0; m < 2; m++) {    for (let k in objs[m]) { c.push(() => k); break; }} checkEval(c.map(f => f()), "a,b");
});

testCase(12, function () {
var c = [];for (var m = 0; m < 2; m++) {    for (let k in (c.push(() => {        try { return k; } catch (e) { return 'tdz'; }    }), {a: 1})) {}} checkEval(c.map(f => f()), "tdz,tdz");
});

testCase(13, function () {
var c = [], n = 3;while (n--) {    let v = n; function g() { return v; } c.push(g);} checkEval(c.map(f => f()), "2,1,0");
});

testCase(14, function () {
var c = [];for (var i = 0; i < 3; i++) {    try { throw i; } catch (e) {        let v = e; function g() { return v; } c.push(g);    }} checkEval(c.map(f => f()), "0,1,2");
});

;__ce.end(undefined);
