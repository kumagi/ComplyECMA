/*---
description: js_interpreter destructuring_complete::should_evaluate_object_member_targets_before_reading_source_
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var log = [];

        function source() {
          log.push('source');
          return {
            get p() {
              log.push('get');
            }
          };
        }

        function target() {
          log.push('target');
          return {
            set q(v) {
              log.push('set');
            }
          };
        }

        function sourceKey() {
          log.push('source-key');
          return {
            toString: function() {
              log.push('source-key-tostring');
              return 'p';
            }
          };
        }

        function targetKey() {
          log.push('target-key');
          return {
            toString: function() {
              log.push('target-key-tostring');
              return 'q';
            }
          };
        }

        ({ [sourceKey()]: target()[targetKey()] } = source());
        log.join(',');
;
        let a = 1, b = 2;
        [a, b] = [b, a];
        checkEval(a * 10 + b, "21");
      

;__ce.end(undefined);
