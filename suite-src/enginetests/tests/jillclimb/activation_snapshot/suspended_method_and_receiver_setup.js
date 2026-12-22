/*---
description: jillclimb activation_snapshot::suspended_method_and_receiver_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Parent {
  read() {
    return this.id;
  }
}
class Child extends Parent {
  #count = 2;
  constructor() {
    super();
    this.id = 7;
  }
  *walk(scale = this.#count) {
    yield () => this.#count++;
    return scale * (super.read() + this.#count);
  }
}
let obj = new Child(), iter = obj.walk();
checkEval(true, "true");


;__ce.end(undefined);
