/*---
description: jit auto-regress/bug783421.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-50e4ff05741e-linux
// Flags: -m -n -a
//
gc()
var p = n
function m() {
  return function(f, code, t) {
	try {
	  evalcx(code, newGlobal())
	} catch (e) {}
  }
}
function n() {
	f()
}
function h(code) {
	f = Function(code)
	p(f, code, true)
}
h("\
  p=m();\
  gcPreserveCode();\
  gcslice(8);\
")
h("\"\"")
h("")
h("gc()")
h("")
h("")
h("gczeal(4,2)")

;__ce.end(undefined);
