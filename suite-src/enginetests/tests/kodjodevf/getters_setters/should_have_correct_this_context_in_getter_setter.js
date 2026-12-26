/*---
description: js_interpreter getters_setters::should_have_correct_this_context_in_getter_setter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            name: 'Test',
            _counter: 0,
            get info() {
              this._counter++;
              return this.name + ' (' + this._counter + ')';
            }
          };
          checkEval(obj.info + ' - ' + obj.info, "Test (1) - Test (2)");
        

;__ce.end(undefined);
