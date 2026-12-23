Blockly.Blocks['Left_front_kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_front_kick',
      message0: '%{BKY_LEFT_FRONT_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_front_kick'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(81, 31, 100, 104, 93, 57, 124, 100, 120, 171, 100, 98, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(81, 31, 100, 90, 91, 48, 129, 88, 120, 171, 100, 94, 107, 146, 76, 92)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(15)',
    'MOTOmove16(81, 31, 100, 87, 98, 86, 99, 78, 120, 171, 100, 94, 107, 146, 76, 88)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(81, 31, 100, 88, 142, 141, 94, 90, 120, 171, 100, 94, 107, 146, 76, 88)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(102, 164, 176, 88, 142, 141, 94, 90, 99, 35, 23, 94, 107, 146, 76, 88)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(102, 164, 176, 100, 147, 135, 60, 107, 99, 35, 23, 100, 190, 146, 76, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(108)',
    'MOTOmove16(102, 165, 177, 99, 117, 26, 190, 100, 99, 35, 23, 100, 190, 146, 76, 101)',
    'MOTOwait()',
    'DelayMs(700)',
    'MOTOsetspeed(40)',
    'MOTOmove16(102, 169, 177, 98, 22, 49, 142, 100, 89, 49, 19, 100, 186, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(112, 164, 181, 102, 62, 126, 40, 101, 98, 31, 23, 100, 141, 75, 160, 102)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(81, 31, 101, 101, 109, 132, 58, 102, 120, 171, 100, 101, 94, 64, 140, 102)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(81, 31, 100, 104, 93, 57, 124, 100, 120, 171, 100, 98, 107, 146, 76, 101)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_front_kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_FRONT_KICK'] + "')\n";
  return code;
}

