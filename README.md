# hello-world

A minimal Node.js HTTP server with no dependencies.

## Requirements

- Node.js 18 or newer

## Run

```bash
npm start
```

Then visit <http://127.0.0.1:3000>.

Override the bind address or port with environment variables:

```bash
HOST=0.0.0.0 PORT=8080 npm start
```

## Endpoints

| Path      | Response                  |
| --------- | ------------------------- |
| `/`       | `Hello, World!`           |
| `/health` | `{"status":"ok"}`         |

## Test

```bash
npm test
```
