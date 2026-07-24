# hello-world

A minimal React app served by a plain Node.js HTTP server. esbuild bundles the
client; there is no framework or config file.

## Requirements

- Node.js 18 or newer

## Install

```bash
npm install
```

## Run

```bash
npm start
```

This builds `public/bundle.js` and starts the server. Then visit
<http://127.0.0.1:3000>.

Override the bind address or port with environment variables:

```bash
HOST=0.0.0.0 PORT=8080 npm start
```

## Develop

In one terminal, rebuild the bundle on every change:

```bash
npm run dev
```

In another, run the server:

```bash
node index.js
```

The server reads files from disk per request, so a browser refresh picks up new
builds without restarting it.

## Layout

| Path                | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `src/App.jsx`       | The `Hello, World!` React component                      |
| `src/main.jsx`      | Mounts `<App />` into `#root`                             |
| `public/index.html` | Page shell that loads `/bundle.js`                        |
| `index.js`          | HTTP server: static files from `public/`, plus `/health`  |

## Endpoints

| Path         | Response                            |
| ------------ | ----------------------------------- |
| `/`          | `public/index.html` (renders React) |
| `/bundle.js` | Built client bundle                 |
| `/health`    | `{"status":"ok"}`                   |

Anything else under `public/` is served by path; unknown paths return 404.

## Test

```bash
npm test
```
