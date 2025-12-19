# Bruno CLI Usage

## Prerequisites
- Install Bruno CLI: `npm install -g @usebruno/cli` or use `npx @usebruno/cli`.

## Run Tests
- Execute the entire users suite:
  ```bash
  bru run integration/requests/users --env local
  ```
- Run a single request:
  ```bash
  bru run integration/requests/users/get-users.bru --env local
  ```

## Environment Management
- Update secrets in `integration/environments/local.env.bru` (`vars:secret`).
- Override variables at runtime with flags, for example:
  ```bash
  bru run integration/requests/users/get-user-by-id.bru --env local --vars target_user_id=5
  ```
