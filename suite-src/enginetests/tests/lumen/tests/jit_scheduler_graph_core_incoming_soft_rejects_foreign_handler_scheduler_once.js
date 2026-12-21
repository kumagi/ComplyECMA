/*---
description: lumen tests::jit_scheduler_graph_core_incoming_soft_rejects_foreign_handler_scheduler_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph core incoming soft reject: ' + message;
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
        var current = scheduler.blocks[ID_HANDLER_A];
        var handler = current.task;
        var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
        current.queue = packet;
        current.state = STATE_SUSPENDED_RUNNABLE;
        scheduler.list = current;

        // A value-only replacement keeps HandlerTask's graph-proven shape/prototype. CORE must
        // remain a soft miss and generic replay must expose all prior Active/addTo effects once.
        var keys = Object.keys(handler).join('|');
        var foreign = new Scheduler();
        var gets = 0, calls = 0, callThis = null, sourceOrder = false;
        Object.defineProperty(foreign, 'suspendCurrent', {
          configurable: true,
          get: function() {
            gets++;
            sourceOrder = handler.v2 === packet && packet.link === null &&
                current.queue === null && current.state === STATE_RUNNING &&
                scheduler.currentId === ID_HANDLER_A &&
                scheduler.currentTcb === current;
            return function() {
              calls++;
              callThis = this;
              return null;
            };
          }
        });
        handler.scheduler = foreign;
        check(Object.keys(handler).join('|') === keys &&
              Object.getPrototypeOf(handler) === HandlerTask.prototype,
              'same-shape Handler fixture');

        scheduler.schedule();

        check(gets === 1 && calls === 1 && callThis === foreign,
              'foreign accessor and call once');
        check(sourceOrder, 'foreign accessor source position');
        check(handler.v2 === packet && packet.link === null &&
              current.queue === null && current.state === STATE_RUNNING,
              'generic Handler effects preserved');
        check(scheduler.currentId === ID_HANDLER_A &&
              scheduler.currentTcb === null &&
              handler.scheduler === foreign &&
              scheduler.blocks[ID_HANDLER_A] === current,
              'scheduler and graph owners retained');
        'ok'
        
});

;__ce.end(undefined);
