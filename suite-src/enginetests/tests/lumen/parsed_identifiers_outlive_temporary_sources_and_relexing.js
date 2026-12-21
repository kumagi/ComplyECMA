/*---
description: lumen parsed_identifiers_outlive_temporary_sources_and_relexing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

                function preservedFunction(parameterName) {
                    const pl\u0061inName = parameterName;
                    const π = 3;
                    const object = {ordinaryName: plainName};
                    return `${(() => { const nestedName = object.ordinaryName + π; return nestedName; })()}`;
                }
                function dividedAwait() { var await = 48, divisor = 6; return await / divisor / 2; }
                function dividedYield() { var yield = 60, divisor = 5; return yield / divisor / 3; }
                function labelled() { outerLabel: for (;;) { break outerLabel; } return 11; }
                'created';
;
checkAsync(function () {
return [preservedFunction(9), preservedFunction.name, dividedAwait(), dividedYield(), labelled()].join(',');
}, "12,preservedFunction,4,4,11");

;__ce.end(undefined, $DONE);
