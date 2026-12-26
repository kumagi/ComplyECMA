/*---
description: chakracore Function/toStringAll.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict, async]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function test(func) {
  console.log(func.toString());
  try {
    var result = func();
    if (result && result.next) {
      result.next();
    }
  } catch (e) {
    // Ignore
  }
}

function testFunctions() {
  function/*ß*/ a/*ß*/()/*ß*/ { console.log('a'); }
  test(a);
  var b = /*ß*/(/*ß*/)/*ß*/ => { console.log('b'); }
  test(b);
  async/*ß*/ function/*ß*/ c/*ß*/()/*ß*/ { console.log('c'); }
  test(c);
  function/*ß*/ */*ß*/d/*ß*/(/*ß*/)/*ß*/ { console.log('d'); }
  test(d);
}
testFunctions();

var objectMemberTest  = {
  a/*ß*/() /*ß*/{ console.log('a'); },
  b: /*ß*/()/*ß*/ => { console.log('b'); },
  async/*ß*/ c/*ß*/()/*ß*/ { console.log('c'); },
  */*ß*/ d/*ß*/()/*ß*/ { console.log('d'); },
  ['e']/*ß*/()/*ß*/ { console.log('e'); },
  async/*ß*/ ['f']/*ß*/()/*ß*/ { console.log('f'); },
  */*ß*/ ['g']/*ß*/()/*ß*/ { console.log('g'); },
  get/*ß*/()/*ß*/ { console.log('get'); },
  set/*ß*/()/*ß*/ { console.log('set'); },
  [/]/.exec(']')]/*ß*/()/*ß*/ { console.log('regex'); },
  [(function () { return 'h'})()]/*ß*/()/*ß*/ { console.log('function'); },
}

for (var i of Object.keys(objectMemberTest)) {
  test(objectMemberTest[i]);
}

var objectAccessorTest = {
  get/*ß*/ a/*ß*/()/*ß*/ { console.log('getter'); },
  set /*ß*/a/*ß*/(x)/*ß*/ { console.log('setter'); },
}

var d = Object.getOwnPropertyDescriptor(objectAccessorTest, 'a');
console.log(d.get.toString())
d.get();
console.log(d.set.toString())
d.set(0);

class ClassTest {
  constructor/*ß*/()/*ß*/ {}
  static /*ß*/a/*ß*/()/*ß*/ {}
  static /*ß*/async/*ß*/ b()/*ß*/ {}
  static /*ß*/*/*ß*/ c/*ß*/()/*ß*/ {}
  static /*ß*/['d']/*ß*/()/*ß*/ {}
  static /*ß*/async /*ß*/['e']/*ß*/()/*ß*/ {}
  static /*ß*/* /*ß*/['f']/*ß*/()/*ß*/ {}

  g/*ß*/()/*ß*/ {}
  async/*ß*/ h/*ß*/()/*ß*/ {}
  */*ß*/ i/*ß*/()/*ß*/ {}
  ['j']/*ß*/()/*ß*/ {}
  async/*ß*/ ['k']/*ß*/()/*ß*/ {}
  * /*ß*/['l']/*ß*/()/*ß*/ {}
}

var classInstance = new ClassTest();

for(var i of ['a', 'b', 'c', 'd', 'e', 'f']) {
  test(ClassTest[i]);
}

for(var i of ['g', 'h', 'i', 'j', 'k', 'l']) {
  test(classInstance[i]);
}
test(classInstance.constructor)

async function awaitTests() {
  return {
    [await 'a']/*ß*/()/*ß*/ { console.log("await a"); }
  }
}
awaitTests().then(o => {
  for (var i of Object.keys(o)) {
    test(o[i]);
  }
});

function * yieldTests() {
  return {
    [yield 'a']/*ß*/()/*ß*/ { console.log("yield a"); }
  }
}

var it = yieldTests();
var last;
do {
  last = it.next();
} while (!last.done);
for (var i of Object.keys(last.value)) {
  test(last.value[i]);
}
;__ce.end("function/*\u00df*/ a/*\u00df*/()/*\u00df*/ { console.log('a'); }\na\n(/*\u00df*/)/*\u00df*/ => { console.log('b'); }\nb\nasync/*\u00df*/ function/*\u00df*/ c/*\u00df*/()/*\u00df*/ { console.log('c'); }\nc\nfunction/*\u00df*/ */*\u00df*/d/*\u00df*/(/*\u00df*/)/*\u00df*/ { console.log('d'); }\nd\na/*\u00df*/() /*\u00df*/{ console.log('a'); }\na\n()/*\u00df*/ => { console.log('b'); }\nb\nasync/*\u00df*/ c/*\u00df*/()/*\u00df*/ { console.log('c'); }\nc\n*/*\u00df*/ d/*\u00df*/()/*\u00df*/ { console.log('d'); }\nd\n['e']/*\u00df*/()/*\u00df*/ { console.log('e'); }\ne\nasync/*\u00df*/ ['f']/*\u00df*/()/*\u00df*/ { console.log('f'); }\nf\n*/*\u00df*/ ['g']/*\u00df*/()/*\u00df*/ { console.log('g'); }\ng\nget/*\u00df*/()/*\u00df*/ { console.log('get'); }\nget\nset/*\u00df*/()/*\u00df*/ { console.log('set'); }\nset\n[/]/.exec(']')]/*\u00df*/()/*\u00df*/ { console.log('regex'); }\nregex\n[(function () { return 'h'})()]/*\u00df*/()/*\u00df*/ { console.log('function'); }\nfunction\nget/*\u00df*/ a/*\u00df*/()/*\u00df*/ { console.log('getter'); }\ngetter\nset /*\u00df*/a/*\u00df*/(x)/*\u00df*/ { console.log('setter'); }\nsetter\na/*\u00df*/()/*\u00df*/ {}\nasync/*\u00df*/ b()/*\u00df*/ {}\n*/*\u00df*/ c/*\u00df*/()/*\u00df*/ {}\n['d']/*\u00df*/()/*\u00df*/ {}\nasync /*\u00df*/['e']/*\u00df*/()/*\u00df*/ {}\n* /*\u00df*/['f']/*\u00df*/()/*\u00df*/ {}\ng/*\u00df*/()/*\u00df*/ {}\nasync/*\u00df*/ h/*\u00df*/()/*\u00df*/ {}\n*/*\u00df*/ i/*\u00df*/()/*\u00df*/ {}\n['j']/*\u00df*/()/*\u00df*/ {}\nasync/*\u00df*/ ['k']/*\u00df*/()/*\u00df*/ {}\n* /*\u00df*/['l']/*\u00df*/()/*\u00df*/ {}\nclass ClassTest {\r\n  constructor/*\u00df*/()/*\u00df*/ {}\r\n  static /*\u00df*/a/*\u00df*/()/*\u00df*/ {}\r\n  static /*\u00df*/async/*\u00df*/ b()/*\u00df*/ {}\r\n  static /*\u00df*/*/*\u00df*/ c/*\u00df*/()/*\u00df*/ {}\r\n  static /*\u00df*/['d']/*\u00df*/()/*\u00df*/ {}\r\n  static /*\u00df*/async /*\u00df*/['e']/*\u00df*/()/*\u00df*/ {}\r\n  static /*\u00df*/* /*\u00df*/['f']/*\u00df*/()/*\u00df*/ {}\r\n\r\n  g/*\u00df*/()/*\u00df*/ {}\r\n  async/*\u00df*/ h/*\u00df*/()/*\u00df*/ {}\r\n  */*\u00df*/ i/*\u00df*/()/*\u00df*/ {}\r\n  ['j']/*\u00df*/()/*\u00df*/ {}\r\n  async/*\u00df*/ ['k']/*\u00df*/()/*\u00df*/ {}\r\n  * /*\u00df*/['l']/*\u00df*/()/*\u00df*/ {}\r\n}\n[yield 'a']/*\u00df*/()/*\u00df*/ { console.log(\"yield a\"); }\nyield a\n[await 'a']/*\u00df*/()/*\u00df*/ { console.log(\"await a\"); }\nawait a\n", $DONE);
