# Inline Media for Twilio Flex

**Version 1.0.0 · MIT License · Live Flex tested**

The project maintainer has confirmed successful operation on a live Twilio Flex instance with WhatsApp. Exact Flex UI and dependency versions have not been recorded; Webchat and other channels have not been independently verified.

Adds inline image previews to agent-side conversation message bubbles in Flex UI 2.x. Designed for Conversations-based WhatsApp and Webchat. Existing attachment controls remain available; non-image attachments are unchanged. Clicking a preview requests a fresh temporary media URL and opens the full image.

## Features

- Inline image previews directly in the agent conversation panel.
- Incoming and outgoing Conversations media supported by the message component.
- Click to open a full-size image using a fresh temporary URL.
- Original attachment controls preserved, including non-image downloads.
- No additional backend or storage required.

## Requirements

- Twilio Flex UI 2.x with Conversations and media sharing enabled
- Node.js version supported by your Flex Plugins CLI
- Twilio CLI and Flex Plugins CLI
- Access to a Flex development account

## Quick start

```bash
git clone https://github.com/maxmito/plugin-inline-media.git
cd plugin-inline-media
twilio plugins:install @twilio-labs/plugin-flex
twilio login
npm install
twilio flex:plugins:start
```

Open http://localhost:3000 and sign in to Flex. Check the active Twilio CLI profile first if you manage multiple accounts.

The included dependency ranges are provisional. If the installed CLI or Flex UI version is incompatible, generate a fresh TypeScript plugin using your CLI (`twilio flex:plugins:create plugin-inline-media --install --typescript`) in a separate directory and copy the two source implementation files into that scaffold. Preserve the generated package configuration and entry point. Align React and Flex UI dependencies with the target Flex version.

## Test checklist

- Receive a JPEG and PNG via WhatsApp.
- Send an image from Flex and verify the agent sees the preview and the customer receives it.
- Click a preview to open the full-size image.
- Verify text messages and PDF attachments still work.
- Switch conversations and reopen an older conversation.
- Verify behavior when the media URL is expired or unavailable.

If no preview appears, verify that your Flex version supplies the Conversations SDK message via `message.source` and exposes `attachedMedia` with `getContentTemporaryUrl()`. Do not log temporary media URLs or customer data. A failed preview leaves the native attachment available.

## Deploy

After successful local testing:

```bash
twilio flex:plugins:deploy --changelog "Inline image previews" --description "Inline Media"
```

Use the release command printed by the CLI and the actual deployed version. Activate only after testing. Roll back via Flex plugin configuration if needed.

## Privacy and scope

No external backend, storage, or account credentials are required by the source. Media is fetched using the existing authenticated Conversations SDK. The feature applies to all supported image messages exposed through the Flex message bubble, not just WhatsApp. This is an independent community project, not an official Twilio product.

## References

- https://www.twilio.com/docs/flex/developer/ui
- https://www.twilio.com/docs/flex/developer/plugins
- https://twilio-professional-services.github.io/flex-project-template/feature-library/inline-media
