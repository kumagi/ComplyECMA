/*---
description: ssrlive/javascript map_set_tests::test_set_other_builtin_methods_reject_invalid_receivers
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const cases = [
          () => Set.prototype.clear.call({}),
          () => Set.prototype.delete.call({}, 1),
          () => Set.prototype.has.call({}, 1),
          () => Set.prototype.values.call({}),
          () => Set.prototype.entries.call({}),
          () => Set.prototype.clear.call(null),
          () => Set.prototype.delete.call(undefined, 1),
          () => Set.prototype.has.call(true, 1),
          () => Set.prototype.values.call("x"),
          () => Set.prototype.entries.call(1),
        ];
        checkEval(cases.every(fn => {
          try {
            fn();
            return false;
          } catch (err) {
            return err instanceof TypeError;
          }
        }), "true");
    

;__ce.end(undefined);
