Blockly.Blocks['Left_front_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_front_hit',
      message0: '%{BKY_LEFT_FRONT_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_front_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(45)',
    'MOTOmove16(20, 80, 185, 90, 91, 48, 129, 88, 120, 160, 150, 92, 107, 146, 76, 92)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(20, 80, 185, 86, 95, 60, 120, 85, 120, 160, 150, 98, 107, 146, 76, 88)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(80, 30, 189, 95, 126, 95, 116, 95, 120, 160, 150, 114, 131, 136, 110, 115)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 40, 100, 95, 110, 70, 120, 93, 120, 160, 100, 105, 90, 130, 80, 107)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 40, 100, 102, 110, 70, 120, 101, 120, 160, 100, 98, 90, 130, 80, 99)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_front_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_FRONT_HIT'] + "')\n";
  return code;
}

