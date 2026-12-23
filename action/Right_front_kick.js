Blockly.Blocks['Right_front_kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_front_kick',
      message0: '%{BKY_RIGHT_FRONT_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_front_kick'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 29, 100, 102, 93, 54, 124, 99, 119, 169, 100, 96, 107, 143, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 29, 100, 106, 93, 54, 124, 108, 119, 169, 100, 110, 109, 152, 71, 112)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 29, 100, 106, 93, 54, 124, 112, 119, 169, 100, 110, 102, 114, 101, 122)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 29, 100, 106, 96, 54, 124, 112, 119, 152, 99, 116, 83, 55, 142, 95)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 165, 177, 106, 96, 54, 124, 112, 98, 35, 23, 116, 83, 55, 142, 95)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 165, 177, 100, 10, 54, 124, 99, 98, 35, 23, 100, 53, 55, 160, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(108)',
    'MOTOmove16(101, 165, 177, 100, 10, 54, 124, 99, 98, 35, 23, 101, 83, 174, 10, 100)',
    'MOTOwait()',
    'DelayMs(700)',
    'MOTOsetspeed(40)',
    'MOTOmove16(111, 151, 181, 100, 14, 54, 124, 99, 98, 31, 23, 102, 178, 151, 58, 100)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(102, 169, 177, 100, 59, 140, 45, 98, 88, 36, 19, 98, 138, 62, 157, 99)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(80, 29, 100, 99, 106, 142, 47, 98, 119, 169, 99, 99, 91, 54, 157, 98)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(80, 29, 100, 102, 93, 54, 124, 99, 119, 169, 100, 96, 107, 143, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_front_kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_FRONT_KICK'] + "')\n";
  return code;
}

