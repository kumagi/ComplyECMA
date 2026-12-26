/*---
description: jint EvalTests::SloppyDirectEvalSupportsVarDestructuringInNestedScopes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function blockScope() {
    {
        let outer = 0;
        eval('var { blockResult } = { blockResult: "block" }');
    }
    return blockResult;
}
function parameterScope(parameter = 0) {
    eval('var { parameterResult } = { parameterResult: "parameter" }');
    return parameterResult;
}
checkEval([blockScope(), parameterScope()].join(","), "block,parameter");

;__ce.end(undefined);
