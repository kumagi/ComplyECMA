/*---
description: jillclimb method::super::delayed_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const key = {
  toString() {
    log += "k";
    return "x";
  },
};
class Base {
  get x() {
    return 41;
  }
  set x(v) {
    this.y = v;
  }
}
class Derived extends Base {
  constructor(update = () => super[(log += "u", key)]++) {
    try {
      delete super[(log += "d", key)];
    } catch (e) {
      if (e.name === "ReferenceError") log += "r";
    }
    return { update, bind: () => super() };
  }
}
const actions = new Derived();
try {
  actions.update();
} catch (e) {
  if (e.name === "ReferenceError") log += "r";
}
const receiver = actions.bind();
checkEval(actions.update() === 41 && receiver.y === 42 && log === "rruk", "true");


;__ce.end(undefined);
