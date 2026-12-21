/*---
description: go-quickjs TestPlaceUpdateNotAnUpdate
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var out = [];
function swapThis() { var t = this.p; this.p = this.q; this.q = t; return this.p + "," + this.q; }
function swapIf() { if (this.p <= 9) { var t = this.p; this.p = this.q; this.q = t; } return this.p + "," + this.q; }
function copyThis() { this.a = this.b; this.b = this.a + 1; return this.a + "," + this.b; }
function nested(x) { return [x, (this.p = this.q, this.q = x)].join("/"); }
function destr() { [this.p, this.q] = [this.q, this.p]; return this.p + "," + this.q; }
var arrow = function () { var g = () => { var t = this.p; this.p = this.q; this.q = t; }; g(); return this.p + "," + this.q; };
function upd() { this.p += this.q; this.q = this.p - this.q; return this.p + "," + this.q; }
var fs = [swapThis, swapIf, copyThis, nested, destr, arrow, upd];
for (var i = 0; i < fs.length; i++) {
  var o = { p: 1, q: 2, a: 3, b: 4 };
  out.push(fs[i].call(o, 7), fs[i].call(o, 8));
}
checkEval(out.join(" "), "2,1 1,2 2,1 1,2 4,5 5,6 7/7 8/8 2,1 1,2 2,1 1,2 3,1 4,3");

;__ce.end(undefined);
