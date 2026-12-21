// Copyright 2024 Nathan Whitaker. All rights reserved. MIT license.

export default async () => {
  // depends on `skip-common.mjs` which contains a TLA
  const a = import("./async-module-ordinal-reset-skip-a_FIXTURE.js");

  // this resolves, resetting the async ordinal counter
  await import("./async-module-ordinal-reset-skip-imports-async-module_FIXTURE.js");

  // start evaluating more modules that depend on `skip-common.mjs`.
  // one of these will receive a duplicate ordinal to
  // `skip-a.mjs`
  await Promise.all([
    a,
    import("./async-module-ordinal-reset-skip-b_FIXTURE.js"),
    import("./async-module-ordinal-reset-skip-c_FIXTURE.js"),
    import("./async-module-ordinal-reset-skip-d_FIXTURE.js"),
    import("./async-module-ordinal-reset-skip-e_FIXTURE.js"),
    import("./async-module-ordinal-reset-skip-f_FIXTURE.js"),
  ]);
  // when `common.mjs` settles, we go to update the state
  // of the modules waiting on it. Due to the duplicate
  // ordinal, one of the modules will be skipped and
  // be stuck pending forever.
};
