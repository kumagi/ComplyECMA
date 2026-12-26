# SPDX-FileCopyrightText: 2026 Ivan Krasilnikov
# SPDX-License-Identifier: MIT

ARG BASE=jsz-rust
FROM $BASE

WORKDIR /src
ARG REPO=https://github.com/ssrlive/javascript.git
RUN git clone --depth=1 "$REPO" .

ARG REV=master
RUN git fetch --depth=1 origin "$REV" && git checkout FETCH_HEAD && git rev-parse HEAD

# REPL aborts on first run when ~/.js_repl_history does not exist
RUN grep -rl load_history js src | xargs -r sed -i '/rl\.load_history/d'

RUN cargo build --release --example js-rs

COPY build/dist.py ./
RUN ./dist.py /dist/ssrlive --binary=/src/target/release/examples/js-rs

ARG TEST262=y
RUN if [ "$TEST262" = y ]; then \
      apt-get update -y && apt-get install -y --no-install-recommends nodejs && \
      node ci/runner.js --limit 1000000; \
    fi || true
COPY engines/ssrlive/convert262.py ./
RUN python3 ./convert262.py test262-results.log -o /dist/ssrlive.ci-test262 -b /dist/ssrlive --test262-dir=/test262 || true
