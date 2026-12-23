Blockly.Blocks['Back_Stretch_arm'] = {
  init: function () {
    this.jsonInit({
      type: 'Back_Stretch_arm',
      message0: '%{BKY_BACK_STRETCH_ARM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Back_Stretch_arm'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,75,45,45,75,75,25,25,25,75,45,45,75,75)',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 125, 80, 124, 100, 120, 170, 100, 100, 75, 120, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(100, 100, 100, 100, 125, 80, 124, 100, 100, 100, 100, 100, 75, 120, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 190, 100, 125, 80, 124, 100, 100, 100, 10, 100, 75, 120, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 12, 190, 100, 125, 85, 124, 100, 100, 188, 10, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 190, 100, 125, 85, 124, 100, 100, 100, 10, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 100, 100, 125, 85, 124, 100, 100, 100, 100, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 125, 85, 124, 100, 120, 170, 100, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Back_Stretch_arm'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BACK_STRETCH_ARM'] + "')\n";
  return code;
}

