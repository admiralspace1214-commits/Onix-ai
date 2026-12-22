# ONYX-7 v0.1

A mobile-friendly chatbot web interface plus a Cloudflare Pages Function for a secure cloud-model connection.

## What's included
- `index.html`: responsive futuristic chat interface for Android and desktop browsers.
- `functions/api/chat.js`: server-side API proxy. The secret API key stays on the server, not in browser code.

## Run/deploy
1. Create a Cloudflare Pages project connected to a GitHub repository containing these files.
2. In the Pages project settings, add `OPENAI_API_KEY` as an encrypted secret/environment variable.
3. Optionally add `OPENAI_MODEL` as a regular environment variable. The starter default is `gpt-4.1-mini`.
4. Deploy. Open the Pages URL in Chrome on the phone or tablet.

Do not put an API key in `index.html`, commit it to GitHub, or send it in chat.
The cloud model provider may charge for API usage. Have a parent/guardian help review account eligibility, billing, and usage limits before enabling paid API access.

## Current limits
- This is v0.1: cloud chat endpoint is prepared, but it will not answer until deployed with a valid server secret.
- Chat history currently lives only in the page's memory and is not saved between reloads.
- Local on-device AI is not implemented yet. Browser/device WebGPU support and model size must be tested before adding it.
- No microphone, camera, or automatic training in this version.
