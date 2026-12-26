/*---
description: js_interpreter complete_prototype_system::prototype_property_shadowing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function Base() {}
          Base.prototype.value = "base";
          
          function Derived() {}
          Derived.prototype = Object.create(Base.prototype);
          Derived.prototype.value = "derived";
          
          var obj = new Derived();
          checkEval(obj.value, "derived");
        

;__ce.end(undefined);
