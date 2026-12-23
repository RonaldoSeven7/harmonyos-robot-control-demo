Blockly.Blocks['Right_flank_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_flank_hit',
      message0: '%{BKY_RIGHT_FLANK_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_flank_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(68)',
    'MOTOmove16(90, 60, 100, 85, 108, 140, 55, 90, 64, 152, 100, 131, 94, 107, 103, 137)',
    'MOTOwait()',
    'DelayMs(150)',
    'MOTOsetspeed(55)',
    'MOTOmove16(90, 60, 100, 74, 110, 77, 110, 77, 64, 152, 100, 108, 81, 106, 96, 111)',
    'MOTOwait()',
    'MOTOsetspeed(55)',
    'MOTOmove16(90, 59, 101, 57, 93, 69, 109, 61, 114, 95, 97, 92, 72, 65, 126, 102)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_flank_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_FLANK_HIT'] + "')\n";
  return code;
}

