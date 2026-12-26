/*---
description: ssrlive/javascript class_tests::test_instance_private_getter_and_setter_pair
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class Counter {
              #value = 0;
              get #x() { return this.#value; }
              set #x(value) { this.#value = value; }
              read() { return this.#x; }
              write(value) { this.#x = value; return this.#x; }
            }
            const counter = new Counter();
            checkEval(counter.read() === 0 && counter.write(20) === 20, "true");
        

;__ce.end(undefined);
