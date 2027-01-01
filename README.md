# AI Fix It

A small browser-based debugging assistant for Python and JavaScript. Paste a short snippet or an error message and get a plain-language explanation. No build step, account, or API key.

## Quick start

Open **index.html** in your browser and press **Check code**. The Python example demonstrates two issues in one line. Switch to JavaScript and select **Load example** to try an accidental assignment.

Quick checks use patterns to spot common mistakes and offer edits for simple cases. They do not execute code. They can miss bugs or misread strings, comments and multiline expressions. Inspect the suggested revision and run your own tests before adopting it.

## Optional AI review

Use a desktop browser with the web Prompt API and an already installed on-device model. From this folder run:

    python3 -m http.server 8000 --bind 127.0.0.1

Open http://localhost:8000 and choose **Ask local AI**. If the model is unavailable the rule checker still works. The app makes no remote API calls and does not download a model automatically. AI responses can be incorrect.

## Development

Run the tests with Node.js 20 or newer:

    node --test checks.test.js

To contribute a new check, add a pattern and explanation in checks.js and include a failing example and a valid counterexample in checks.test.js.

## License

MIT
