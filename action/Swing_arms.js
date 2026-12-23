Blockly.Blocks['Swing_arms'] = {
  init: function () {
    this.jsonInit({
      type: 'Swing_arms',
      message0: '%{BKY_SWING_ARMS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Swing_arms'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 120, 158, 101, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 120, 158, 101, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Swing_arms'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SWING_ARMS'] + "')\n";
  return code;
}

