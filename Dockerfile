# One image for the API and the web app, and a second ("tools") for one-off jobs (migrations, demo data).
#   docker compose --profile app up --build
#
# DEV-021:
#  - the base image is pinned to an exact Node release and its digest (same major, 24, as before), so a rebuild gets the
#    same bytes. Bump both on purpose, not by accident: the digest is the multi-arch index digest shown on Docker Hub for
#    the tag (24.24.0 is the 7 Dec 2026 security release);
#  - multi-stage: the runtime image carries production dependencies and build output only, no sources, no dev tooling;
#  - no secret enters any layer: .env files are outside the build context (.dockerignore), .env.example is no longer
#    copied in, and every secret (SECRETS_KEY, AUDIT_HMAC_KEY, database URLs, backup bucket keys) is given to the
#    container at run time;
#  - every image runs as the unprivileged "node" user; in the runtime image the application files belong to root, so
#    the process cannot rewrite its own code.
ARG NODE_IMAGE=node:24.24.0-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8

# ---- all dependencies, for building ---------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
COPY package.json package-lock.json turbo.json tsconfig.base.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
COPY packages/domain/package.json packages/domain/
COPY packages/i18n/package.json packages/i18n/
RUN npm ci --no-audit --no-fund

# ---- build ----------------------------------------------------------------------------------------------------------
FROM deps AS build
COPY apps/api apps/api
COPY apps/web apps/web
COPY packages packages
COPY spec spec
# The web app's /api rewrite is fixed at build time; inside compose the API is reachable as "api".
ARG API_URL=http://api:4100
ENV API_URL=$API_URL NEXT_TELEMETRY_DISABLED=1
RUN npx turbo run build --filter=@varchasv/web --filter=@varchasv/api

# ---- one-off jobs: migrations (tsx) and the demo seed need the dev tooling, so they get their own image ---------------
#   docker build --target tools -t varchasv-erp-tools .
FROM build AS tools
RUN chown -R node:node /app
USER node
CMD ["npm", "run", "db:migrate"]

# ---- production dependencies only -----------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
COPY packages/domain/package.json packages/domain/
COPY packages/i18n/package.json packages/i18n/
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

# ---- runtime (the default, last stage) ------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
# Package manifests and production node_modules (including the workspace links under node_modules/@varchasv).
COPY --from=prod-deps /app /app
# Build output only: no TypeScript sources, tests or dev tooling.
COPY --from=build /app/packages/domain/dist packages/domain/dist
COPY --from=build /app/packages/db/dist packages/db/dist
COPY --from=build /app/packages/db/migrations packages/db/migrations
COPY --from=build /app/packages/db/scripts packages/db/scripts
COPY --from=build /app/packages/i18n packages/i18n
COPY --from=build /app/apps/api/dist apps/api/dist
COPY --from=build /app/apps/web/.next apps/web/.next
COPY --from=build /app/apps/web/public apps/web/public
COPY --from=build /app/apps/web/next.config.ts apps/web/next.config.ts
# The PDF renderer's browser and its system libraries (needs root, so before USER).
RUN node node_modules/playwright-core/cli.js install --with-deps --only-shell chromium \
  && rm -rf /var/lib/apt/lists/* apps/web/.next/cache
USER node
EXPOSE 4100 3100
CMD ["node", "apps/api/dist/server.js"]
