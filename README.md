# Beginner Node.js Exercises

Five separate exercises for practicing console output, HTTP servers, the file system, password generation, and email with Nodemailer.

## Requirements

Install Node.js, then run `npm install` in this project folder.

## Exercises

- `npm run hello` prints `HELLO WORLD`.
- `npm run server` starts a local server at http://localhost:3000. Stop it with Ctrl+C.
- `npm run files` writes `Hello Node` to `welcome.txt`, then reads `hello.txt` if it exists. Create `hello.txt` yourself to try the read operation.
- `npm run password` prints a random practice password. Do not reuse it as an account password.
- `npm run email` sends a real email. First copy `.env.example` to `.env` and enter your SMTP provider settings and your own recipient address. Use a provider app password where required. Never commit `.env` or share credentials.

The project ignores `.env`, `node_modules`, and the local npm cache in `.gitignore`.
