Blockly.Blocks['Touch_head'] = {
  init: function () {
    this.jsonInit({
      type: 'Touch_head',
      message0: '%{BKY_TOUCH_HEAD}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Touch_head'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'DelayMs(600)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Touch_head'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['TOUCH_HEAD'] + "')\n";
  return code;
}

