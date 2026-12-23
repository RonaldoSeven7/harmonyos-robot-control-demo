Blockly.Blocks['S_shake_arm'] = {
  init: function () {
    this.jsonInit({
      type: 'S_shake_arm',
      message0: '%{BKY_S_SHAKE_ARM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['S_shake_arm'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(28)',
    'MOTOmove16(100, 100, 100, 90, 93, 55, 124, 88, 100, 100, 100, 110, 107, 145, 76, 112)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(130, 170, 100, 118, 107, 89, 104, 99, 130, 130, 100, 142, 97, 120, 89, 128)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(165, 80, 100, 88, 105, 85, 108, 87, 180, 80, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(70, 70, 100, 58, 103, 80, 111, 72, 75, 30, 100, 82, 93, 111, 96, 101)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(20, 120, 100, 88, 105, 85, 108, 87, 35, 120, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(130, 170, 100, 118, 107, 89, 104, 99, 130, 130, 100, 142, 97, 120, 89, 128)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(165, 80, 100, 88, 105, 85, 108, 87, 180, 80, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(70, 70, 100, 58, 103, 80, 111, 72, 75, 30, 100, 82, 93, 111, 96, 101)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(20, 120, 100, 88, 105, 85, 108, 87, 35, 120, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(130, 170, 100, 118, 107, 89, 104, 99, 130, 130, 100, 142, 97, 120, 89, 128)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(165, 80, 100, 88, 105, 85, 108, 87, 180, 80, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(70, 70, 100, 58, 103, 80, 111, 72, 75, 30, 100, 82, 93, 111, 96, 101)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(20, 120, 100, 88, 105, 85, 108, 87, 35, 120, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(130, 170, 100, 118, 107, 89, 104, 99, 130, 130, 100, 142, 97, 120, 89, 128)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(165, 80, 100, 88, 105, 85, 108, 87, 180, 80, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(70, 70, 100, 58, 103, 80, 111, 72, 75, 30, 100, 82, 93, 111, 96, 101)',
    'MOTOwait()',
    'MOTOsetspeed(36)',
    'MOTOmove16(20, 120, 100, 88, 105, 85, 108, 87, 35, 120, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 80, 100, 88, 105, 85, 108, 87, 110, 120, 100, 112, 95, 115, 92, 113)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(53)',
    'MOTOmove16(80, 30, 100, 102, 93, 55, 124, 98, 120, 170, 100, 98, 107, 145, 76, 102)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['S_shake_arm'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['S_SHAKE_ARM'] + "')\n";
  return code;
}

