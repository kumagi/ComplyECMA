/*---
description: ssrlive/javascript map_set_tests::test_set_prototype_methods_reject_weakset_receivers
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const weak = new WeakSet();
        const cases = [
          () => Set.prototype.add.call(weak, {}),
          () => Set.prototype.has.call(weak, {}),
          () => Set.prototype.delete.call(weak, {}),
          () => Set.prototype.clear.call(weak),
          () => Set.prototype.values.call(weak),
          () => Set.prototype.entries.call(weak),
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
