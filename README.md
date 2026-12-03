# Form to Telegram automation (demo)

Demo work, not client work. A Google Form submission sends a formatted message to a Telegram chat.

1. Create a bot with BotFather, copy the token.
2. Get your chat id (message the bot, then open getUpdates).
3. In the form's Apps Script, paste Code.gs and set script properties BOT_TOKEN and CHAT_ID.
4. Add an installable trigger: From form, On form submit.

The token is never stored in the code.
