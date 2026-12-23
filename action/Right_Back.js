Blockly.Blocks['Right_Back'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_Back',
      message0: '%{BKY_RIGHT_BACK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_Back'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_Back'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_BACK'] + "')\n";
  return code;
}

