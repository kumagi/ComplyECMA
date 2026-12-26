/*---
description: js_interpreter getters_setters::should_handle_multiple_getters_setters_on_same_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            _a: 1,
            _b: 2,
            get a() { return this._a; },
            set a(val) { this._a = val; },
            get b() { return this._b; },
            set b(val) { this._b = val; }
          };
          obj.a = 10;
          obj.b = 20;
          checkEval(obj.a + obj.b, "30");
        

;__ce.end(undefined);
