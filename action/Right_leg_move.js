Blockly.Blocks['Right_leg_move'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_leg_move',
      message0: '%{BKY_RIGHT_LEG_MOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_leg_move'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(163, 97, 101, 98, 93, 56, 124, 102, 40, 112, 101, 102, 107, 145, 76, 102)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(14)',
    'MOTOmove16(163, 97, 101, 97, 93, 55, 123, 104, 40, 112, 101, 107, 109, 152, 71, 115)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(60)',
    'MOTOmove16(165, 98, 10, 102, 93, 55, 123, 109, 40, 112, 190, 114, 91, 149, 60, 121)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(163, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 31, 100, 100, 93, 56, 124, 100, 121, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_leg_move'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_LEG_MOVE'] + "')\n";
  return code;
}

