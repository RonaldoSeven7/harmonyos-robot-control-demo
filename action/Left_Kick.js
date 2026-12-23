Blockly.Blocks['Left_Kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_Kick',
      message0: '%{BKY_LEFT_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_Kick'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,40,40,40,40,40,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(9)',
    'MOTOmove16(80, 30, 100, 96, 86, 55, 121, 82, 120, 170, 100, 100, 107, 130, 89, 92)',
    'MOTOwait()',
    'MOTOsetspeed(9)',
    'MOTOmove16(80, 40, 100, 91, 103, 78, 110, 79, 113, 162, 100, 99, 99, 124, 88, 88)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(60, 45, 167, 88, 105, 122, 70, 95, 120, 160, 100, 99, 99, 124, 88, 87)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(22)',
    'MOTOmove16(60, 45, 177, 67, 129, 132, 64, 94, 120, 160, 100, 99, 99, 124, 88, 86)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(45)',
    'MOTOmove16(60, 45, 177, 67, 113, 99, 98, 117, 120, 160, 100, 110, 99, 124, 88, 86)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(27)',
    'MOTOmove16(60, 45, 177, 67, 129, 132, 64, 94, 120, 160, 100, 110, 99, 124, 88, 86)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(22)',
    'MOTOmove16(60, 45, 143, 84, 110, 136, 49, 79, 120, 160, 100, 99, 99, 124, 88, 87)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(60, 45, 143, 91, 103, 73, 124, 79, 120, 160, 100, 99, 99, 124, 88, 88)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_Kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_KICK'] + "')\n";
  return code;
}

