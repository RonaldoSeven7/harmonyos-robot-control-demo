Blockly.Blocks['Shake_hands'] = {
  init: function () {
    this.jsonInit({
      type: 'Shake_hands',
      message0: '%{BKY_SHAKE_HANDS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Shake_hands'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,70,70,70,60,25,25,25,60,70,70,70,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(79, 29, 136, 100, 93, 55, 124, 100, 120, 172, 65, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(20, 20, 190, 78, 102, 95, 96, 95, 110, 100, 10, 84, 109, 139, 82, 111)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(90, 100, 190, 116, 91, 61, 118, 90, 190, 170, 15, 122, 98, 105, 104, 105)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(20, 20, 190, 78, 102, 95, 96, 95, 110, 100, 10, 84, 109, 139, 82, 111)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(90, 100, 190, 116, 91, 61, 118, 90, 190, 170, 15, 122, 98, 105, 104, 105)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(79, 29, 136, 100, 93, 55, 124, 100, 120, 172, 65, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Shake_hands'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SHAKE_HANDS'] + "')\n";
  return code;
}

