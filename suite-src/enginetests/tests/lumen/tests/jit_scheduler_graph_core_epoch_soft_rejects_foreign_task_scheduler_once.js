/*---
description: lumen tests::jit_scheduler_graph_core_epoch_soft_rejects_foreign_task_scheduler_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph core soft reject: ' + message;
        }
        function addSix(scheduler) {
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
          for (var id = 0; id < NUMBER_OF_IDS; id++)
            scheduler.blocks[id].state = STATE_HELD;
        }

        var scheduler = new Scheduler();
        addSix(scheduler);
        var device = scheduler.blocks[ID_DEVICE_A];
        var handler = scheduler.blocks[ID_HANDLER_A];
        var worker = scheduler.blocks[ID_WORKER];
        var workerTask = worker.task;
        device.state = STATE_RUNNING;
        handler.state = STATE_RUNNING;
        worker.state = STATE_RUNNING;
        scheduler.list = device;

        // Replacing the value retains WorkerTask's exact shape and prototype, so the base graph
        // remains valid. Only CORE's all-six outer-Scheduler identity contract must decline.
        var keys = Object.keys(workerTask).join('|');
        var foreign = new Scheduler();
        var gets = 0, calls = 0, callThis = null, sourceOrder = false;
        Object.defineProperty(foreign, 'suspendCurrent', {
          configurable: true,
          get: function() {
            gets++;
            sourceOrder =
                device.state === STATE_SUSPENDED &&
                handler.state === STATE_SUSPENDED &&
                worker.state === STATE_RUNNING &&
                scheduler.currentId === ID_WORKER &&
                scheduler.currentTcb === worker;
            return function() {
              calls++;
              callThis = this;
              return null;
            };
          }
        });
        workerTask.scheduler = foreign;
        check(Object.keys(workerTask).join('|') === keys &&
              Object.getPrototypeOf(workerTask) === WorkerTask.prototype,
              'same-shape task fixture');

        scheduler.schedule();

        check(gets === 1 && calls === 1 && callThis === foreign,
              'foreign accessor and call once');
        check(sourceOrder, 'foreign accessor source position');
        check(device.state === STATE_SUSPENDED &&
              handler.state === STATE_SUSPENDED,
              'base graph continued before generic fallback');
        check(worker.state === STATE_RUNNING &&
              scheduler.currentTcb === null &&
              scheduler.currentId === ID_WORKER,
              'foreign result preserved');
        check(worker.task === workerTask && workerTask.scheduler === foreign &&
              scheduler.blocks[ID_WORKER] === worker,
              'foreign and graph owners retained');
        'ok'
        
});

;__ce.end(undefined);
