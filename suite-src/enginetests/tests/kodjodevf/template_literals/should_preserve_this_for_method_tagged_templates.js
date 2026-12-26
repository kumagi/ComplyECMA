/*---
description: js_interpreter template_literals::should_preserve_this_for_method_tagged_templates
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {
            prefix: "x",
            tag(strings, value) {
              return this.prefix + strings[0] + value + strings[1];
            }
          };
;
checkEval(obj.tag`a${1}b`, "xa1b");

;__ce.end(undefined);
