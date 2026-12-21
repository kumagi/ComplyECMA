/*---
description: lumen tests::jit_scheduler_graph_epoch_rejects_observable_and_foreign_scheduler_graphs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler graph reject: ' + message;
        }
        function addSix(scheduler, idleCount) {
          scheduler.addIdleTask(ID_IDLE, 0, null, idleCount);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
        }

        // An observable blocks property must decline eager graph validation without invoking
        // user code. The one source-level Idle release reads it only after committing count/v1
        // and currentId, which the getter records exactly once.
        var observable = new Scheduler();
        addSix(observable, 2);
        var observableIdle = observable.blocks[ID_IDLE];
        var observableDevice = observable.blocks[ID_DEVICE_B];
        var storedBlocks = observable.blocks;
        var blocksGets = 0, getterCount = -1, getterV1 = -1, getterId = -1;
        var getterWasCurrent = false;
        Object.defineProperty(observable, 'blocks', {
          configurable: true,
          get: function() {
            blocksGets++;
            getterCount = observableIdle.task.count;
            getterV1 = observableIdle.task.v1;
            getterId = this.currentId;
            getterWasCurrent = this.currentTcb === observableIdle;
            return storedBlocks;
          }
        });
        observable.schedule();
        check(blocksGets === 1 && getterCount === 1 && getterV1 === 0xD008 &&
              getterId === ID_IDLE && getterWasCurrent,
              'blocks getter ran once after Idle prefix');
        check(observableIdle.state === STATE_HELD &&
              observableDevice.state === STATE_SUSPENDED &&
              observable.currentTcb === null,
              'observable graph ordinary result');

        // A role task can retain the exact own shape/prototype while its scheduler identity is
        // foreign. Entry validation must reject before calling the foreign method. Drop every
        // outside owner: the task.scheduler edge alone must keep both scheduler and marker alive.
        var mismatch = new Scheduler();
        addSix(mismatch, 1);
        var mismatchDevice = mismatch.blocks[ID_DEVICE_B];
        var mismatchTask = mismatchDevice.task;
        mismatchDevice.state = STATE_RUNNING;
        var foreign = new Scheduler();
        var marker = { code: 223, seen: 0 };
        foreign.marker = marker;
        var methodHits = 0, methodId = -1, methodWasCurrent = false;
        var methodThis = null;
        foreign.suspendCurrent = function() {
          methodHits++;
          methodId = mismatch.currentId;
          methodWasCurrent = mismatch.currentTcb === mismatchDevice;
          methodThis = this;
          this.marker.seen++;
          return null;
        };
        mismatchTask.scheduler = foreign;
        foreign = null;
        marker = null;

        mismatch.schedule();
        check(methodHits === 1 && methodId === ID_DEVICE_B &&
              methodWasCurrent && methodThis === mismatchTask.scheduler,
              'foreign scheduler method ran once at source position');
        check(mismatchTask.scheduler.marker.code === 223 &&
              mismatchTask.scheduler.marker.seen === 1,
              'last-owner scheduler and marker survived rejection');
        check(mismatchDevice.state === STATE_RUNNING && mismatch.currentTcb === null &&
              mismatch.currentId === ID_DEVICE_B,
              'foreign scheduler ordinary result');
        'ok'
        
});

;__ce.end(undefined);
