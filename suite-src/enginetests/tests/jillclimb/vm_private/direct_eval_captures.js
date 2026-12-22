/*---
description: jillclimb vm_private::direct_eval_captures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(n) {
  return class {
    #x = n;
    capture() {
      return eval("o=>#x in o ? ++o.#x : 0");
    }
    read() {
      return (() => eval("this.#\\u0078"))();
    }
    inner() {
      return eval("new (class { #x=9; read(){return this.#x} })().read()");
    }
  };
}
let A = make(3), B = make(5), a = new A(), b = new B(), add = a.capture();
checkEval(add(a) === 4 && add(b) === 0 && a.read() === 4 && b.read() === 5
  && a.inner() === 9, "true");


;__ce.end(undefined);
