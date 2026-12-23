Blockly.Blocks['Right_Kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_Kick',
      message0: '%{BKY_RIGHT_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_Kick'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,30,40,40,40,40)',
    'MOTOsetspeed(9)',
    'MOTOmove16(80, 30, 100, 100, 93, 70, 111, 108, 120, 170, 100, 104, 114, 145, 79, 118)',
    'MOTOwait()',
    'MOTOsetspeed(9)',
    'MOTOmove16(87, 39, 100, 101, 101, 76, 110, 112, 120, 160, 100, 109, 97, 127, 81, 121)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 40, 100, 101, 101, 76, 110, 112, 132, 161, 33, 116, 90, 64, 151, 121)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(22)',
    'MOTOmove16(80, 40, 100, 111, 101, 76, 110, 117, 150, 161, 23, 153, 90, 64, 151, 121)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(45)',
    'MOTOmove16(80, 40, 100, 101, 101, 76, 110, 115, 150, 161, 23, 153, 87, 95, 113, 83)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(27)',
    'MOTOmove16(80, 40, 100, 101, 101, 76, 110, 115, 150, 161, 23, 153, 90, 64, 151, 121)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(22)',
    'MOTOmove16(80, 40, 100, 101, 101, 76, 110, 112, 150, 161, 57, 116, 90, 64, 151, 121)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(80, 40, 100, 101, 101, 76, 110, 112, 150, 160, 57, 109, 97, 127, 82, 121)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_Kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_KICK'] + "')\n";
  return code;
}

