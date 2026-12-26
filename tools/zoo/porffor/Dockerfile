# ComplyECMA: Porffor's repository runs as it is since it dropped package.json
ARG BASE=jsz-node
FROM $BASE
WORKDIR /src
ARG REPO=https://github.com/CanadaHonk/porffor.git
ARG REV=main
RUN git clone "$REPO" . && git checkout "$REV" && git rev-parse HEAD
RUN mkdir -p /dist/porffor-dist && cp -r compiler runtime /dist/porffor-dist/ && cp LICENSE /dist/porffor.LICENSE
RUN printf '#!/bin/sh\nd=$(dirname "$(readlink -f "$0")")\nexec node --experimental-import-text --disable-warning=ExperimentalWarning "$d/porffor-dist/runtime/index.js" "$@"\n' > /dist/porffor && chmod +x /dist/porffor && echo '{}' > /dist/porffor.json
