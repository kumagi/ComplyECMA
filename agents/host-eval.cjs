// host-eval.cjs — test262 host for LLRT. Usage: llrt host-eval.cjs <file>
//
// LLRT compiles every file it is given as strict code (a module or a CommonJS
// function), so a plain file is never a sloppy global Script: `with`,
// undeclared assignments and duplicate declarations all fail to parse. Its
// QuickJS core does support Scripts, and indirect eval is the one way in.
// Known difference: top-level let/const/class are not visible to a second
// $262.evalScript, and global vars are deletable.
(function () {
  const file = process.argv[process.argv.length - 1];
  const log = console.error.bind(console); // tests replace console
  const exit = process.exit.bind(process);
  const source = require('fs').readFileSync(file, 'utf8');
  try {
    (0, eval)(source);
  } catch (e) {
    let name = 'Error';
    let message = '';
    try {
      name = (e && e.constructor && e.constructor.name) || (e && e.name) || typeof e;
      message = String(e !== null && typeof e === 'object' ? e.message : e);
    } catch (_) { /* hostile error object */ }
    log('Uncaught ' + name + ': ' + message);
    exit(1);
  }
})();
