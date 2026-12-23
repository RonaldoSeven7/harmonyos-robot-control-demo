Blockly.Blocks['Stoop_down'] = {
  init: function () {
    this.jsonInit({
      type: 'Stoop_down',
      message0: '%{BKY_STOOP_DOWN}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Stoop_down'] = function (block) {
  const code = [
    'MOTOrigid16(55,55,55,60,60,60,60,60,55,55,55,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 95, 112, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 55, 124, 100, 95, 112, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 55, 124, 100, 182, 112, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(12, 97, 101, 100, 93, 55, 124, 100, 182, 112, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(18)',
    'MOTOmove16(12, 97, 101, 98, 114, 55, 133, 100, 182, 112, 101, 102, 86, 145, 67, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(18)',
    'MOTOmove16(12, 97, 101, 100, 93, 55, 124, 100, 182, 112, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(18)',
    'MOTOmove16(12, 97, 101, 98, 114, 55, 133, 100, 182, 112, 101, 102, 86, 145, 67, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(18)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Stoop_down'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['STOOP_DOWN'] + "')\n";
  return code;
}

