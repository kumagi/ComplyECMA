/*---
description: go-quickjs TestDeadCode
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var out = [];
function t1() { if (false) { var v = 1; } return typeof v + ":" + v; }
function t2() { if (false) { function g() {} } try { return typeof g + ":" + String(g); } catch (e) { return e.name; } }
function t2b() { while (false) { function h() {} } try { return String(h); } catch (e) { return e.name; } }
function t3() { if (false) { let x = 1; const y = 2; class C {} } try { x; return "x"; } catch (e) { return e.name; } }
function t4() { return 1; var y = 2; function g() {} }
function t5() { return typeof g + typeof y; var y; function g() {} }
function t6() { var log = []; function f() { try { return 1; log.push("dead"); } finally { log.push("fin"); } } return f() + log.join(); }
function t7() { var r = ""; L: for (;;) { if (false) { continue L; } r += "a"; break; r += "dead"; } return r; }
function t8() { var r = ""; outer: while (true) { while (false) { break outer; } r += "b"; break outer; } return r; }
function t9() { var r = ""; switch (1) { case 1: r += "a"; break; r += "dead"; case 2: r += "b"; } return r; }
function t10() { var r = 0; for (r = 5; false; r++) { r = 99; } return r; }
function t11() { var r = 0; do { r++; } while (false); return r; }
function t12() { var r; try { throw 7; r = 1; } catch (e) { return e; } }
function t13(x) { if (x) { return "a"; } else { return "b"; } return "dead"; }
function t14() { var r = ""; for (var i = 0; i < 3; i++) { if (i == 1) { continue; r += "x"; } r += i; } return r; }
function t15() { var r = []; for (let i = 0; i < 2; i++) { r.push(() => i); if (false) { r = null; } } return r.map(f => f()).join(); }
function t16() { if (true) { var a = 1; } else { var b = 2; } return a + ":" + b; }
function* t17() { yield 1; return 2; yield 3; }
function t18() { var r = 0; L: { r = 1; break L; r = 2; } return r; }
function t19() { if (!0) return "folded"; return "dead"; }
function t20() { for (let i = 0; false; i++) { return "dead"; } return "after"; }
function se(src) { try { new Function(src); return "parsed"; } catch (e) { return e.name; } }
out.push(t1(), t2(), t2b(), t3(), t4(), t5(), t6(), t7(), t8(), t9(), t10(), t11(), t12(), t13(1) + t13(0),
	t14(), t15(), t16(), [...t17()].join(), t18(), t19(), t20());
out.push([eval("1; if (false) 2;"), eval("1; if (true) 2; else 3;"), eval("3; while (false) 4;"),
	eval("5; do { 6 } while (false)"), eval("7; for (8; false;) 9;"), eval("10; if (!0) 11;"),
	eval("12; L: { 13; break L; 14; }"), eval("15; if (false) { 16 } else { }")].map(String).join());
out.push([se("if (false) { break; }"), se("return; break;"), se("if (false) { continue; }"),
	se("while (false) { x = 1 = 2; }"), se("if (false) { ({ __proto__: 1, __proto__: 2 }); }"),
	se("return; class C { m() { this.#x; } }"), se("'use strict'; if (false) { with (a) {} }"),
	se("if (false) { let a; var a; }"), se("return; L: L: ;"), se("if (0) { function* g() { yield = 1; } }"),
	se("throw 1; delete this.#y;")].join());

checkEval(out.join('|'), "undefined:undefined|undefined:undefined|undefined|ReferenceError|1|functionundefined|1fin|a|b|a|5|1|7|ab|02|0,1|1:undefined|1|1|folded|after|undefined,2,undefined,6,undefined,11,13,undefined|SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError");
});

testCase(3, function () {
checkEval((function () { return eval("var out = [];\nfunction t1() { if (false) { var v = 1; } return typeof v + \":\" + v; }\nfunction t2() { if (false) { function g() {} } try { return typeof g + \":\" + String(g); } catch (e) { return e.name; } }\nfunction t2b() { while (false) { function h() {} } try { return String(h); } catch (e) { return e.name; } }\nfunction t3() { if (false) { let x = 1; const y = 2; class C {} } try { x; return \"x\"; } catch (e) { return e.name; } }\nfunction t4() { return 1; var y = 2; function g() {} }\nfunction t5() { return typeof g + typeof y; var y; function g() {} }\nfunction t6() { var log = []; function f() { try { return 1; log.push(\"dead\"); } finally { log.push(\"fin\"); } } return f() + log.join(); }\nfunction t7() { var r = \"\"; L: for (;;) { if (false) { continue L; } r += \"a\"; break; r += \"dead\"; } return r; }\nfunction t8() { var r = \"\"; outer: while (true) { while (false) { break outer; } r += \"b\"; break outer; } return r; }\nfunction t9() { var r = \"\"; switch (1) { case 1: r += \"a\"; break; r += \"dead\"; case 2: r += \"b\"; } return r; }\nfunction t10() { var r = 0; for (r = 5; false; r++) { r = 99; } return r; }\nfunction t11() { var r = 0; do { r++; } while (false); return r; }\nfunction t12() { var r; try { throw 7; r = 1; } catch (e) { return e; } }\nfunction t13(x) { if (x) { return \"a\"; } else { return \"b\"; } return \"dead\"; }\nfunction t14() { var r = \"\"; for (var i = 0; i < 3; i++) { if (i == 1) { continue; r += \"x\"; } r += i; } return r; }\nfunction t15() { var r = []; for (let i = 0; i < 2; i++) { r.push(() => i); if (false) { r = null; } } return r.map(f => f()).join(); }\nfunction t16() { if (true) { var a = 1; } else { var b = 2; } return a + \":\" + b; }\nfunction* t17() { yield 1; return 2; yield 3; }\nfunction t18() { var r = 0; L: { r = 1; break L; r = 2; } return r; }\nfunction t19() { if (!0) return \"folded\"; return \"dead\"; }\nfunction t20() { for (let i = 0; false; i++) { return \"dead\"; } return \"after\"; }\nfunction se(src) { try { new Function(src); return \"parsed\"; } catch (e) { return e.name; } }\nout.push(t1(), t2(), t2b(), t3(), t4(), t5(), t6(), t7(), t8(), t9(), t10(), t11(), t12(), t13(1) + t13(0),\n\tt14(), t15(), t16(), [...t17()].join(), t18(), t19(), t20());\nout.push([eval(\"1; if (false) 2;\"), eval(\"1; if (true) 2; else 3;\"), eval(\"3; while (false) 4;\"),\n\teval(\"5; do { 6 } while (false)\"), eval(\"7; for (8; false;) 9;\"), eval(\"10; if (!0) 11;\"),\n\teval(\"12; L: { 13; break L; 14; }\"), eval(\"15; if (false) { 16 } else { }\")].map(String).join());\nout.push([se(\"if (false) { break; }\"), se(\"return; break;\"), se(\"if (false) { continue; }\"),\n\tse(\"while (false) { x = 1 = 2; }\"), se(\"if (false) { ({ __proto__: 1, __proto__: 2 }); }\"),\n\tse(\"return; class C { m() { this.#x; } }\"), se(\"'use strict'; if (false) { with (a) {} }\"),\n\tse(\"if (false) { let a; var a; }\"), se(\"return; L: L: ;\"), se(\"if (0) { function* g() { yield = 1; } }\"),\n\tse(\"throw 1; delete this.#y;\")].join());\n\nout.join('|')"); })(), "undefined:undefined|undefined:undefined|undefined|ReferenceError|1|functionundefined|1fin|a|b|a|5|1|7|ab|02|0,1|1:undefined|1|1|folded|after|undefined,2,undefined,6,undefined,11,13,undefined|SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError");
});

;__ce.end(undefined);
