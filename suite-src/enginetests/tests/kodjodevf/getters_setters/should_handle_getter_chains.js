/*---
description: js_interpreter getters_setters::should_handle_getter_chains
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            _base: 10,
            get doubled() { return this._base * 2; },
            get tripled() { return this.doubled + this._base; },
            get final() { return this.tripled * 2; }
          };
          checkEval(obj.final, "60");
        

;__ce.end(undefined);
