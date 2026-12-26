/*---
description: ssrlive/javascript class_tests::test_anonymous_class_expression_computed_accessors_use_runtime_key
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let instanceGetter = Object.getOwnPropertyDescriptor(
              (class { get /* a */ ["g"]() { return 1; } }).prototype,
              "g"
            );
            let instanceSetter = Object.getOwnPropertyDescriptor(
              (class { set /* a */ ["s"](value) {} }).prototype,
              "s"
            );
            let staticGetter = Object.getOwnPropertyDescriptor(
              class { static get /* a */ ["sg"]() { return 1; } },
              "sg"
            );
            let staticSetter = Object.getOwnPropertyDescriptor(
              class { static set /* a */ ["ss"](value) {} },
              "ss"
            );

            checkEval(instanceGetter !== undefined &&
            typeof instanceGetter.get === "function" &&
            instanceSetter !== undefined &&
            typeof instanceSetter.set === "function" &&
            staticGetter !== undefined &&
            typeof staticGetter.get === "function" &&
            staticSetter !== undefined &&
            typeof staticSetter.set === "function", "true");
        

;__ce.end(undefined);
