// The zoo's runner (MIT, Ivan Krasilnikov) with three changes for ComplyECMA: a failed
// script ends with status 1, --module runs a module, and timers and jobs get to run.
import 'dart:async';
import 'dart:io';

import 'package:js_interpreter/js_interpreter.dart';

void main(List<String> args) {
  final module = args.contains('--module');
  final path = args.where((a) => a != '--module').first;
  void fail(Object e) {
    stderr.writeln('Uncaught exception: $e');
    exitCode = 1;
  }

  runZonedGuarded(() async {
    final interpreter = JSInterpreter();
    String resolve(String id, String? importer) =>
        id.startsWith('.') ? Uri.file(importer ?? path).resolve(id).toFilePath() : id;
    interpreter.setModuleResolver(resolve);
    interpreter.setModuleLoader((id) async => File(id).readAsStringSync());
    try {
      if (module) {
        await interpreter.loadModule(File(path).absolute.path);
      } else {
        interpreter.eval(File(path).readAsStringSync());
      }
    } catch (e) {
      fail(e);
    }
  }, (e, _) => fail(e));
}
