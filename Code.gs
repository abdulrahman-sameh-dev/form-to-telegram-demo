// Demo: Google Form responses -> Telegram message.
// Setup: Script properties BOT_TOKEN and CHAT_ID. Add a trigger: onFormSubmit (from form).
function onFormSubmit(e) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('BOT_TOKEN');
  var chatId = props.getProperty('CHAT_ID');
  var lines = e.response.getItemResponses().map(function (r) {
    return r.getItem().getTitle() + ': ' + r.getResponse();
  });
  var text = 'New form response (demo)\n' + lines.join('\n');
  var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ chat_id: chatId, text: text }),
    muteHttpExceptions: true
  });
  if (res.getResponseCode() !== 200) console.error(res.getContentText());
}
