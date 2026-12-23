Blockly.Blocks['control_led'] = {
  init: function () {
    this.jsonInit({
      type: 'control_led',
      message0: '%1 %{BKY_LED} %2',
      args0: [
        {
          type: 'field_dropdown',
          name: 'action',
          options: [
            ['%{BKY_OPEN}', 'open'],
            ['%{BKY_CLOSE}', 'close'],
          ],
        },
        {
          type: 'field_dropdown',
          name: 'sn',
          options: () => getSensorOptions(sensorsType.led),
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

Blockly.Lua['control_led'] = undefined

Blockly.JavaScript['control_led'] = function (block) {
  const action = block.getFieldValue('action');
  const sn = block.getFieldValue('sn');
  return generateControlBlocklyCode({
    fnName: `${action}LED`,
    sn,
    newLineCharacter: '\n',
  });
}

