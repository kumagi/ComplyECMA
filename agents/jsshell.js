'use strict';
// SpiderMonkey 45 shell: generic prelude plus the two shell functions it has.
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class JSShell extends CliAgent {}
JSShell.runtime = genericRuntime(`
  $262.evalScript = function (code) { return g.evaluate(code); };
  $262.createRealm = function () {
    var realm = g.newGlobal();
    realm.eval($262.source);
    realm.$262.source = $262.source;
    return realm.$262;
  };
  $262.IsHTMLDDA = g.objectEmulatingUndefined ? g.objectEmulatingUndefined() : undefined;
`);

module.exports = JSShell;
