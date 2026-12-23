Blockly.Blocks['Right_back_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_back_hit',
      message0: '%{BKY_RIGHT_BACK_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_back_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(68)',
    'MOTOmove16(80, 40, 115, 95, 113, 55, 144, 95, 120, 160, 185, 105, 127, 145, 96, 105)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_back_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_BACK_HIT'] + "')\n";
  return code;
}

