/*---
description: jillclimb vm_function::heritage_private_scope
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Outer {
  #x = 1;
  make() {
    let capture;
    class Inner extends (capture = () => [Inner, this.#x], Object) {
      static #x = 2;
      static ok = capture()[0] === Inner && capture()[1] === 1 && this.#x === 2;
    }
    return Inner.ok;
  }
}
checkEval((new Outer()).make(), "true");


;__ce.end(undefined);
