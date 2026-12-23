Blockly.Blocks['music'] = {
  init: function () {
    this.jsonInit({
      type: 'music',
      message0: '%{BKY_AELOS_MUSIC} %1',
      args0: [
        {
          type: 'field_input',
          name: 'music_name',
          text: '%{BKY_DEFAULT_MUSIC_INPUT}',
          spellcheck: false,
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: Blockly.Msg.ControlHUE,
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['music'] = undefined

Blockly.JavaScript['music'] = function (block) {
  const music_name = block.getFieldValue('music_name');
  return music_name && music_name !== Blockly.Msg['DEFAULT_MUSIC_INPUT']
    ? `await robotVoice('${music_name}')\n`
    : '';
}

