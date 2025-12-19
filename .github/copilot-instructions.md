# Copilot Instructions

## Mission Alignment
- Follow the QA Engineer agent guidelines for all integration work.
- Prioritize maintainable Bruno `.bru` files in `integration/requests`.

## Authoring Standards
- One request per file; keep scenarios atomic.
- Every `.bru` needs a `meta` block (`name`, `type`, unique `seq`) and descriptive `tags` (e.g., `smoke`, `regression`, `api/<feature>`).
- Organize by domain (for example, `integration/requests/users/`).

## Variables & Security
- Reference `{{base_url}}`, `{{api_version}}`, and `{{access_token}}`; never hardcode secrets.
- Place non-sensitive defaults in `vars` and secrets in `vars:secret`.
- Use the `~` prefix to disable optional params instead of deleting them.

## Dynamic Behavior
- `script:pre-request`: inject headers, derive URLs, seed request variables.
- `script:post-response`: capture IDs or tokens with `bru.setVar`, perform cleanup, or prepare chaining data.

## Assertions
- Each request must assert the status code and critical response structure.
- Validate schema shape and data types using helpers like `module.exports.isValidEmail` from `integration/lib/helpers.js` via `bru.require('helpers.js')`.
- Cover success paths plus negative or error scenarios when relevant.

## Shared Utilities
- Put reusable regex or format checks in `integration/lib/helpers.js` and import with `bru.require('helpers.js')`.

## CLI Automation
- Store environments in `integration/environments`.
- Run single files or folders via Bruno CLI: `bru run integration/requests/users/get-users.bru --env local`.
- Ensure tests are idempotent and safe for CI/CD.

## Documentation
- Update `integration/README.md` whenever workflows or commands change.
