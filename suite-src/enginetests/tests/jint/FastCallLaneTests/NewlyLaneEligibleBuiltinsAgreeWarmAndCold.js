/*---
description: jint FastCallLaneTests::NewlyLaneEligibleBuiltinsAgreeWarmAndCold
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
function run(f, a, b) {
    const cold = f(a, b);
    f(a, b);
    return f(a, b) === cold ? cold : "DRIFT";
}
const m = new Map();
out.push(run(function (k, v) { m.set(k, v); return m.get(k); }, "k", 7));
const s = new Set([1, 2]);
out.push(run(function (v) { return s.has(v); }, 1));
out.push(run(function (v) { return new Set([1, 2]).delete(v); }, 2));
out.push(run(function (v) { return [1, 2, 3].reverse().join(""); }));
out.push(run(function (v) { return [1, 2, 3].toReversed().join(""); }));
out.push(run(function (v) { return [1, 2, 3].shift(); }));
out.push(run(function (v) { return (1.23456).toFixed(v); }, 2));
out.push(run(function (v) { return Math.trunc(v); }, -4.7));
out.push(run(function (v) { return /a(b)/.test(v); }, "cab"));
out.push(run(function (v) { return ({ x: 1 }).hasOwnProperty(v); }, "x"));
out.push(run(function (v) { return isNaN(v); }, "nope"));
out.push(run(function (v) { return isFinite(v); }, "12"));
out.push(run(function (v) { return typeof Date.now(); }));
let brand = "";
try { const g = Map.prototype.get; g({}, 1); g({}, 1); } catch (e) { brand = e.constructor.name; }
out.push(brand);
checkEval(out.join("|"), "7|true|true|321|321|1|1.23|-4|true|true|true|true|number|TypeError");

;__ce.end(undefined);
