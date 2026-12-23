Blockly.Blocks['Scratch_head'] = {
  init: function () {
    this.jsonInit({
      type: 'Scratch_head',
      message0: '%{BKY_SCRATCH_HEAD}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Scratch_head'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 55, 45, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 35, 60, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(24)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Scratch_head'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SCRATCH_HEAD'] + "')\n";
  return code;
}

