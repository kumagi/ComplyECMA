/*---
description: js_interpreter string_replace_es2018::should_parse_and_transform_URLs
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<protocol>https?):\/\/(?<domain>[^\/]+)(?<path>\/.*)?/;
        const result = 'Visit https://example.com/page'.replace(regex, 
          'Protocol: $<protocol>, Domain: $<domain>, Path: $<path>');
        checkEval(result, "Visit Protocol: https, Domain: example.com, Path: /page");
      

;__ce.end(undefined);
