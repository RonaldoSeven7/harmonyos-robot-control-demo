Blockly.Blocks['aelos_while'] = {
  init: function() {
    this.jsonInit({
      "type": "aelos_while",
      "message0": "%{BKY_AELOS_WHILE} %1 %{BKY_AELOS_DO} %2",
      "args0": [{
        "type": "input_value",
        "name": "condition",
        "check": "Boolean"
      }, {
        "type": "input_statement",
        "name": "do"
      }],
      "previousStatement": null,
      "nextStatement": null,
      "colour": '#86C113',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['aelos_while'] = function (block) {
  const condition = Blockly.Lua.valueToCode(block, 'condition', Blockly.Lua.ORDER_NONE) || 'false';
  const do_code = Blockly.Lua.statementToCode(block, 'do') || '  pass\n';

  const code = `while (${condition})\ndo\n${do_code}\nHKEY()\nend\n`;
  return code;
}

Blockly.JavaScript['aelos_while'] = function (block) {
  const argument0 =
    Blockly.JavaScript.valueToCode(block, 'condition', Blockly.JavaScript.ORDER_NONE) || 'false';
  let branch = Blockly.JavaScript.statementToCode(block, 'do');
  branch = Blockly.JavaScript.addLoopTrap(branch, block.id);
  return 'while (' + argument0 + ') {\n' + branch + '}\n';
}

Blockly.Blocks['aelos_compare'] = {
  init: function() {
    this.jsonInit({
      "type": "aelos_compare",
      "message0": "%1 %2 %3",
      "args0": [{
        "type": "input_value",
        "name": "input_1",
        "check": ["Number", "Variable","Remote_type"]
      }, {
        "type": "field_dropdown",
        "name": "OP",
        "options": [
          [
            "=",
            "JNE"
          ],
          [
            "\u2260",
            "JE"
          ],
          [
            "<",
            "JAE"
          ],
          [
            "\u200f\u2265\u200f",
            "JA"
          ],
          [
            ">",
            "JBE"
          ],
          [
            "\u200f\u2264\u200f",
            "JB"
          ]
        ]
      }, {
        "type": "input_value",
        "name": "input_2",
        "check": ["Number", "Variable","Remote_type"]
      }],
      "inputsInline": true,
      "output": "Boolean",
      "outputShape": Blockly.OUTPUT_SHAPE_HEXAGONAL,
      "colour": '#86C113',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['aelos_compare'] = function (block) {
  const op_map = {
    JNE: '==',
    JE: '~=',
    JAE: '<',
    JA: '<=',
    JBE: '>',
    JB: '>=',
  };
  const input_1 = Blockly.Lua.valueToCode(block, 'input_1', Blockly.Lua.ORDER_ATOMIC);
  const input_2 = Blockly.Lua.valueToCode(block, 'input_2', Blockly.Lua.ORDER_ATOMIC);
  const operation = op_map[block.getFieldValue('OP')];
  let code = '';

  if (input_1 && input_2) {
    code = `${input_1} ${operation} ${input_2}`;
  } else {
    code = 'false';
  }

  return [code, Blockly.Lua.ORDER_NONE];
}

Blockly.JavaScript['aelos_compare'] = function (block) {
  const operator = OP_MAP[block.getFieldValue('OP')];
  const order =
    operator === '==' || operator === '!='
      ? Blockly.JavaScript.ORDER_EQUALITY
      : Blockly.JavaScript.ORDER_RELATIONAL;
  const argument0 = Blockly.JavaScript.valueToCode(block, 'input_1', order) || '0';
  const argument1 = Blockly.JavaScript.valueToCode(block, 'input_2', order) || '0';
  const code = argument0 + ' ' + operator + ' ' + argument1;
  return [code, order];
}

Blockly.Blocks['remote_control_button'] = {
  init: function () {
    this.jsonInit({
      type: 'remote_control_button',
      message0: '%{BKY_REMOTE_CONTROL_BUTTON_REMOTE}， %1 ，%{BKY_REMOTE_CONTROL_BUTTON_KEY} %2',
      args0: [
        { type: 'field_dropdown', name: 'mode', options: remoteControlMode() },
        { type: 'field_dropdown', name: 'key', options: remoteControlKey },
      ],
      output: 'Remote_type',
      colour: Blockly.Msg.ControlHUE,
      tooltip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['remote_control_button'] = undefined

Blockly.JavaScript['remote_control_button'] = function (block) {
  const mode = block.getFieldValue('mode');
  const key = block.getFieldValue('key');
  const code = `setKey('${mode}', '${key}')`;
  return [code, Blockly.JavaScript.ORDER_FUNCTION_CALL];
}

Blockly.Blocks['remote_control'] = {
  init: function () {
    this.jsonInit({
      type: 'remote_control',
      message0: '%{BKY_GAMEPAD} %1 %{BKY_GAMEPAD_VAR} %2',
      args0: [
        {
          type: 'input_dummy',
        },
        {
          type: 'input_value',
          name: 'variable',
          check: 'Variable',
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: Blockly.Msg.ControlHUE,
      tooltip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['remote_control'] = undefined

Blockly.JavaScript['remote_control'] = function (block) {
  const variable = Blockly.JavaScript.valueToCode(block, 'variable', Blockly.JavaScript.ORDER_NONE);
  return `${variable && `${variable} = `}await getKey()\n`;
}

Blockly.Blocks['aelos_if_else'] = {
  init: function() {
    this.jsonInit({
      "type": "aelos_if_else",
      "message0": "%{BKY_AELOS_IF} %1 %{BKY_AELOS_DO} %2 %{BKY_AELOS_ELSE} %3",
      "args0": [
        {
          "type": "input_value",
          "name": "condition",
          "check": "Boolean"
        },
        {
          "type": "input_statement",
          "name": "if_do"
        },
        {
          "type": "input_statement",
          "name": "else_do"
        }
      ],
      "previousStatement": null,
      "nextStatement": null,
      "colour": '#86C113',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['aelos_if_else'] = function (block) {
  const condition = Blockly.Lua.valueToCode(block, 'condition', Blockly.Lua.ORDER_NONE) || 'false';
  const if_do = Blockly.Lua.statementToCode(block, 'if_do');
  const else_do = Blockly.Lua.statementToCode(block, 'else_do');

  const code = `if ${condition} then \n${if_do} \nHKEY()\nelse \n${else_do}\nHKEY()\nend\n`;
  return code;
}

Blockly.JavaScript['aelos_if_else'] = function (block) {
  const condition =
    Blockly.JavaScript.valueToCode(block, 'condition', Blockly.JavaScript.ORDER_NONE) || 'false';
  const if_do = Blockly.JavaScript.statementToCode(block, 'if_do');
  const else_do = Blockly.JavaScript.statementToCode(block, 'else_do');
  const code = 'if (' + condition + ') {\n' + if_do + '} else {\n' + else_do + '}';
  return code + '\n';
}

Blockly.Blocks['Beat_wooden_drum'] = {
  init: function () {
    this.jsonInit({
      type: 'Beat_wooden_drum',
      message0: '%{BKY_BEAT_WOODEN_DRUM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Beat_wooden_drum'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 100, 106, 142, 50, 100, 120, 170, 100, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(79, 30, 138, 100, 106, 142, 50, 100, 121, 170, 19, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 35, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 35, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 35, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 35, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 35, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 35, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 37, 139, 100, 106, 142, 50, 100, 170, 177, 20, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(24)',
    'MOTOmove16(79, 30, 138, 100, 106, 142, 50, 100, 121, 170, 19, 100, 97, 60, 154, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(79, 38, 103, 98, 105, 141, 51, 99, 108, 170, 90, 115, 96, 62, 147, 114)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(24)',
    'MOTOmove16(79, 38, 103, 93, 105, 73, 115, 94, 108, 170, 90, 108, 93, 126, 79, 106)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(24)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Beat_wooden_drum'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BEAT_WOODEN_DRUM'] + "')\n";
  return code;
}

Blockly.Blocks['delayed'] = {
  init: function () {
    this.jsonInit({
      type: 'delayed',
      message0: '%{BKY_DELAY} %1 %{BKY_SECOND_DELAY_TIME}',
      args0: [
        {
          type: 'field_number',
          name: 'time',
          value: 0,
          min: 0,
          max: 5000,
          precision: 0.1,
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: Blockly.Msg.ControlHUE,
      tooltip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['delayed'] = undefined

Blockly.JavaScript['delayed'] = function (block) {
  const time = block.getFieldValue('time');
  const code = `await sleep(${time})\n`;
  return code;
}

Blockly.Blocks['Split_goal'] = {
  init: function () {
    this.jsonInit({
      type: 'Split_goal',
      message0: '%{BKY_SPLIT_GOAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#7148F5',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Split_goal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(100, 100, 100, 20, 128, 133, 59, 65, 100, 100, 100, 180, 72, 67, 141, 135)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(101, 100, 101, 20, 80, 32, 135, 65, 99, 100, 99, 180, 120, 168, 65, 135)',
    'MOTOwait()',
    'DelayMs(600)',
    'MOTOsetspeed(30)',
    'MOTOmove16(100, 100, 100, 20, 128, 133, 59, 65, 100, 100, 100, 180, 72, 67, 141, 135)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(103, 39, 113, 74, 125, 139, 62, 74, 97, 161, 87, 126, 75, 61, 138, 126)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(85, 50, 130, 100, 125, 135, 67, 100, 115, 150, 70, 100, 75, 65, 134, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 98, 108, 143, 44, 103, 118, 166, 99, 103, 97, 59, 160, 103)',
    'MOTOwait()',
    'DelayMs(250)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Split_goal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SPLIT_GOAL'] + "')\n";
  return code;
}

Blockly.Blocks['Right_foot_shot'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_foot_shot',
      message0: '%{BKY_RIGHT_FOOT_SHOT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#7148F5',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_foot_shot'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(8)',
    'MOTOmove16(80, 40, 100, 108, 93, 55, 123, 111, 120, 160, 100, 114, 109, 152, 71, 115)',
    'MOTOwait()',
    'MOTOsetspeed(34)',
    'MOTOmove16(80, 40, 100, 105, 113, 55, 130, 114, 120, 160, 100, 114, 58, 88, 96, 117)',
    'MOTOwait()',
    'MOTOsetspeed(34)',
    'MOTOmove16(90, 37, 38, 107, 113, 68, 115, 114, 135, 161, 35, 123, 139, 84, 122, 104)',
    'MOTOwait()',
    'MOTOsetspeed(90)',
    'MOTOmove16(79, 39, 100, 105, 113, 64, 126, 114, 119, 161, 99, 123, 98, 105, 119, 112)',
    'MOTOwait()',
    'MOTOsetspeed(110)',
    'MOTOmove16(71, 23, 166, 105, 101, 57, 129, 113, 120, 160, 150, 123, 48, 153, 29, 104)',
    'MOTOwait()',
    'DelayMs(400)',
    'MOTOsetspeed(25)',
    'MOTOmove16(80, 40, 100, 105, 97, 55, 128, 112, 120, 160, 100, 123, 70, 122, 58, 117)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(80, 40, 100, 105, 95, 55, 123, 113, 120, 160, 100, 123, 90, 119, 86, 120)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 40, 100, 107, 93, 55, 123, 110, 120, 160, 100, 113, 103, 127, 83, 122)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_foot_shot'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_FOOT_SHOT'] + "')\n";
  return code;
}

Blockly.Blocks['Right_hand_up'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_hand_up',
      message0: '%{BKY_RIGHT_HAND_UP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_hand_up'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 40, 100, 90, 91, 48, 129, 76, 120, 160, 100, 98, 107, 146, 76, 92)',
    'MOTOwait()',
    'MOTOsetspeed(46)',
    'MOTOmove16(40, 43, 141, 90, 101, 71, 112, 69, 44, 86, 100, 98, 107, 146, 76, 92)',
    'MOTOwait()',
    'DelayMs(400)',
    'MOTOsetspeed(35)',
    'MOTOmove16(40, 43, 141, 96, 93, 56, 124, 96, 170, 138, 100, 106, 107, 146, 76, 104)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(28, 21, 181, 93, 108, 67, 132, 92, 121, 170, 100, 103, 118, 135, 100, 106)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 43, 100, 100, 93, 56, 124, 100, 120, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 31, 100, 100, 93, 56, 124, 100, 121, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_hand_up'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_HAND_UP'] + "')\n";
  return code;
}

Blockly.Blocks['Left_hand_up'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_hand_up',
      message0: '%{BKY_LEFT_HAND_UP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_hand_up'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 40, 100, 102, 93, 54, 124, 107, 120, 160, 100, 110, 109, 152, 71, 118)',
    'MOTOwait()',
    'MOTOsetspeed(46)',
    'MOTOmove16(156, 114, 100, 102, 93, 54, 128, 108, 160, 157, 59, 111, 99, 132, 83, 121)',
    'MOTOwait()',
    'DelayMs(400)',
    'MOTOsetspeed(35)',
    'MOTOmove16(30, 62, 100, 94, 93, 54, 124, 96, 160, 157, 59, 104, 107, 144, 76, 104)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(79, 30, 100, 97, 82, 65, 100, 94, 170, 179, 19, 107, 92, 133, 68, 108)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 120, 157, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 31, 100, 100, 93, 56, 124, 100, 121, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_hand_up'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_HAND_UP'] + "')\n";
  return code;
}

Blockly.Blocks['Stretch_arm'] = {
  init: function () {
    this.jsonInit({
      type: 'Stretch_arm',
      message0: '%{BKY_STRETCH_ARM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Stretch_arm'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 94, 105, 63, 124, 93, 120, 170, 100, 106, 95, 137, 76, 107)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 21, 188, 100, 93, 55, 124, 100, 119, 169, 99, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(82, 18, 187, 100, 93, 55, 124, 100, 119, 183, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(82, 100, 187, 100, 93, 55, 124, 100, 119, 183, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(82, 100, 187, 100, 93, 55, 124, 100, 118, 100, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(22, 39, 187, 100, 93, 55, 124, 100, 178, 161, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 100, 100, 93, 55, 124, 100, 100, 100, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(35)',
    'MOTOmove16(50, 190, 100, 100, 93, 55, 124, 100, 150, 10, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 100, 100, 93, 55, 124, 100, 100, 100, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Stretch_arm'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['STRETCH_ARM'] + "')\n";
  return code;
}

Blockly.Blocks['Bow'] = {
  init: function () {
    this.jsonInit({
      type: 'Bow',
      message0: '%{BKY_BOW}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Bow'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 100, 150, 75, 130, 100, 120, 170, 100, 100, 50, 125, 70, 100)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Bow'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BOW'] + "')\n";
  return code;
}

Blockly.Blocks['Squat'] = {
  init: function () {
    this.jsonInit({
      type: 'Squat',
      message0: '%{BKY_SQUAT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Squat'] = function (block) {
  const code = [
    'MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 130, 130, 77, 100, 120, 170, 100, 100, 70, 70, 123, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Squat'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SQUAT'] + "')\n";
  return code;
}

Blockly.Blocks['Push-up'] = {
  init: function () {
    this.jsonInit({
      type: 'Push-up',
      message0: '%{BKY_PUSH-UP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Push-up'] = function (block) {
  const code = [
    'MOTOrigid16(90,90,90,40,40,40,40,40,90,90,90,40,40,40,40,40)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 41, 154, 100, 110, 140, 55, 100, 120, 159, 46, 100, 90, 60, 145, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 41, 157, 98, 156, 140, 44, 100, 120, 159, 43, 99, 43, 59, 156, 99)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(100, 10, 185, 100, 160, 130, 35, 100, 100, 190, 15, 100, 40, 70, 165, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(15, 80, 190, 99, 109, 50, 154, 100, 185, 120, 10, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOrigid16(65,65,65,60,60,60,60,60,65,65,65,60,60,60,60,60)',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(77, 32, 168, 99, 109, 50, 154, 100, 120, 168, 35, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 93, 177, 99, 109, 50, 154, 100, 183, 104, 27, 101, 91, 151, 46, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(15, 80, 190, 100, 120, 90, 45, 100, 185, 120, 10, 100, 80, 110, 155, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 15, 155, 100, 162, 140, 55, 100, 110, 185, 45, 100, 38, 60, 145, 100)',
    'MOTOwait()',
    'MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 15, 155, 100, 162, 140, 55, 100, 110, 185, 45, 100, 38, 60, 145, 100)',
    'MOTOwait()',
    'DelayMs(50)',
    'MOTOsetspeed(42)',
    'MOTOmove16(90, 15, 140, 100, 150, 165, 50, 100, 110, 185, 60, 100, 50, 35, 150, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 113, 100, 130, 165, 46, 100, 120, 170, 87, 100, 70, 35, 158, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 100, 120, 130, 77, 100, 120, 170, 100, 100, 80, 70, 123, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Push-up'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['PUSH-UP'] + "')\n";
  return code;
}

Blockly.Blocks['Stop_Signal'] = {
  init: function () {
    this.jsonInit({
      type: 'Stop_Signal',
      message0: '%{BKY_STOP_SIGNAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Stop_Signal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 182, 71, 100, 93, 57, 124, 101, 121, 171, 100, 101, 108, 145, 76, 101)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Stop_Signal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['STOP_SIGNAL'] + "')\n";
  return code;
}

Blockly.Blocks['Slow_signal'] = {
  init: function () {
    this.jsonInit({
      type: 'Slow_signal',
      message0: '%{BKY_SLOW_SIGNAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Slow_signal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 107, 162, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 100, 100, 93, 57, 125, 101, 107, 169, 59, 101, 107, 145, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 107, 162, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 100, 100, 93, 57, 125, 101, 107, 169, 59, 101, 107, 145, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Slow_signal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SLOW_SIGNAL'] + "')\n";
  return code;
}

Blockly.Blocks['Outstretched_hands'] = {
  init: function () {
    this.jsonInit({
      type: 'Outstretched_hands',
      message0: '%{BKY_OUTSTRETCHED_HANDS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Outstretched_hands'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(68)',
    'MOTOmove16(76, 11, 190, 100, 93, 55, 124, 99, 124, 189, 10, 100, 107, 145, 76, 101)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(40)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Outstretched_hands'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['OUTSTRETCHED_HANDS'] + "')\n";
  return code;
}

Blockly.Blocks['Front_fall_dance'] = {
  init: function () {
    this.jsonInit({
      type: 'Front_fall_dance',
      message0: '%{BKY_FRONT_FALL_DANCE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Front_fall_dance'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,30,60,60,60,30,60,60,60,30,60,60,60,30)',
    'MOTOsetspeed(30)',
    'MOTOmove16(85, 50, 130, 100, 100, 145, 44, 99, 115, 150, 70, 100, 100, 55, 155, 100)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(78, 27, 180, 93, 155, 130, 60, 99, 115, 178, 20, 101, 49, 70, 140, 96)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(28, 69, 188, 93, 102, 77, 42, 97, 178, 110, 16, 100, 101, 122, 159, 93)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(118, 58, 187, 93, 95, 74, 119, 98, 116, 113, 18, 99, 104, 118, 83, 92)',
    'MOTOwait()',
    'MOTOsetspeed(31)',
    'MOTOmove16(10, 160, 125, 100, 80, 80, 70, 100, 190, 40, 75, 100, 120, 120, 130, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(33)',
    'MOTOmove16(70, 45, 115, 100, 93, 55, 124, 100, 130, 155, 85, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(33)',
    'MOTOmove16(70, 45, 130, 100, 20, 125, 75, 100, 130, 155, 70, 100, 180, 80, 125, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(70, 45, 170, 100, 57, 71, 108, 100, 130, 155, 30, 100, 143, 129, 92, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(70, 45, 172, 100, 55, 31, 136, 100, 130, 155, 25, 100, 145, 169, 62, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(25)',
    'MOTOmove16(70, 45, 172, 40, 60, 31, 136, 42, 130, 155, 25, 160, 140, 169, 64, 158)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(70, 45, 172, 97, 60, 31, 136, 100, 130, 155, 25, 105, 140, 169, 64, 100)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(70, 45, 172, 40, 60, 31, 136, 42, 130, 155, 25, 160, 140, 169, 64, 158)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(70, 45, 172, 97, 60, 31, 136, 100, 130, 155, 25, 105, 140, 169, 64, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(70, 45, 172, 100, 65, 71, 111, 100, 130, 155, 25, 100, 135, 129, 89, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(70, 45, 160, 100, 20, 125, 75, 100, 130, 155, 40, 100, 180, 80, 125, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(70, 45, 110, 100, 10, 135, 75, 100, 130, 155, 90, 100, 190, 65, 125, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOrigid16(60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60)',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 143, 189, 69, 142, 113, 46, 94, 189, 65, 16, 127, 51, 86, 157, 109)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(10, 143, 189, 50, 150, 115, 45, 80, 189, 66, 16, 150, 50, 85, 155, 120)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(90, 15, 190, 63, 162, 145, 33, 75, 110, 185, 10, 137, 38, 55, 167, 125)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(90, 15, 190, 63, 162, 145, 33, 67, 110, 185, 10, 137, 38, 55, 167, 133)',
    'MOTOwait()',
    'MOTOsetspeed(45)',
    'MOTOmove16(103, 39, 113, 74, 162, 145, 62, 74, 97, 161, 87, 126, 38, 55, 138, 126)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(85, 50, 130, 100, 121, 155, 45, 100, 115, 150, 70, 100, 88, 40, 155, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(79, 41, 101, 99, 105, 145, 45, 99, 116, 150, 111, 101, 94, 55, 160, 101)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Front_fall_dance'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['FRONT_FALL_DANCE'] + "')\n";
  return code;
}

Blockly.Blocks['Front_Hug'] = {
  init: function () {
    this.jsonInit({
      type: 'Front_Hug',
      message0: '%{BKY_FRONT_HUG}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Front_Hug'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(70, 90, 190, 100, 93, 55, 124, 100, 110, 110, 10, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(31, 38, 169, 100, 93, 55, 124, 100, 180, 158, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(18, 38, 169, 100, 93, 55, 124, 100, 190, 158, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(31, 38, 169, 100, 93, 55, 124, 100, 180, 158, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(18, 38, 169, 100, 93, 55, 124, 100, 190, 158, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(31, 38, 169, 100, 93, 55, 124, 100, 180, 158, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(18, 38, 169, 100, 93, 55, 124, 100, 190, 158, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(90, 30, 130, 100, 90, 55, 124, 100, 110, 170, 70, 100, 110, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Front_Hug'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['FRONT_HUG'] + "')\n";
  return code;
}

Blockly.Blocks['Front_Roll'] = {
  init: function () {
    this.jsonInit({
      type: 'Front_Roll',
      message0: '%{BKY_FRONT_ROLL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Front_Roll'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 98, 97, 145, 41, 99, 120, 170, 100, 100, 98, 53, 159, 99)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(85, 30, 130, 100, 140, 152, 60, 100, 115, 170, 70, 100, 60, 48, 140, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 10, 185, 100, 165, 145, 35, 100, 100, 190, 15, 100, 35, 55, 165, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(75, 89, 190, 100, 140, 90, 40, 100, 129, 108, 10, 100, 60, 110, 160, 100)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(57, 79, 131, 100, 140, 90, 40, 100, 138, 131, 66, 100, 60, 110, 160, 100)',
    'MOTOwait()',
    'MOTOsetspeed(80)',
    'MOTOmove16(44, 69, 190, 100, 26, 100, 146, 100, 162, 134, 10, 100, 174, 105, 52, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(68)',
    'MOTOmove16(47, 56, 190, 100, 26, 100, 146, 100, 160, 131, 10, 100, 174, 105, 52, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(37)',
    'MOTOmove16(115, 176, 127, 101, 51, 150, 33, 101, 85, 24, 78, 99, 153, 50, 165, 102)',
    'MOTOwait()',
    'MOTOsetspeed(37)',
    'MOTOmove16(116, 177, 160, 101, 51, 150, 33, 101, 84, 24, 43, 99, 153, 50, 165, 102)',
    'MOTOwait()',
    'MOTOsetspeed(37)',
    'MOTOmove16(116, 177, 160, 101, 51, 150, 33, 101, 84, 24, 43, 99, 153, 50, 165, 102)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(116, 177, 160, 100, 69, 139, 43, 100, 86, 24, 43, 99, 134, 61, 162, 101)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(97, 25, 170, 100, 102, 149, 61, 100, 122, 164, 29, 100, 104, 50, 148, 99)',
    'MOTOwait()',
    'MOTOsetspeed(37)',
    'MOTOmove16(69, 64, 100, 101, 100, 144, 33, 101, 121, 130, 99, 99, 100, 56, 165, 102)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(20)',
    'MOTOmove16(83, 28, 98, 100, 123, 152, 44, 103, 115, 169, 89, 103, 78, 46, 161, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(15)',
    'MOTOmove16(85, 30, 102, 99, 107, 150, 44, 100, 115, 162, 96, 99, 94, 50, 159, 98)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(85, 30, 102, 102, 110, 73, 116, 101, 115, 162, 96, 106, 91, 122, 84, 99)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Front_Roll'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['FRONT_ROLL'] + "')\n";
  return code;
}

Blockly.Blocks['Squat_walk'] = {
  init: function () {
    this.jsonInit({
      type: 'Squat_walk',
      message0: '%{BKY_SQUAT_WALK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Squat_walk'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 97, 104, 145, 42, 101, 120, 170, 100, 103, 97, 54, 159, 103)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 120, 135, 68, 111, 119, 148, 95, 107, 69, 54, 121, 119)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 125, 135, 68, 108, 119, 148, 95, 116, 55, 70, 92, 118)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 107, 116, 132, 77, 88, 119, 148, 95, 107, 99, 64, 146, 96)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 93, 131, 146, 79, 81, 119, 148, 95, 96, 80, 65, 132, 89)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 84, 145, 130, 108, 82, 119, 148, 95, 96, 75, 65, 132, 92)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 93, 101, 136, 54, 104, 119, 148, 95, 93, 84, 68, 123, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 120, 135, 68, 111, 119, 148, 95, 107, 69, 54, 121, 119)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 125, 135, 68, 108, 119, 148, 95, 116, 55, 70, 92, 118)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 107, 116, 132, 77, 88, 119, 148, 95, 107, 99, 64, 146, 96)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 93, 131, 146, 79, 81, 119, 148, 95, 96, 80, 65, 132, 89)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 84, 145, 130, 108, 82, 119, 148, 95, 96, 75, 65, 132, 92)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 93, 101, 136, 54, 104, 119, 148, 95, 93, 84, 68, 123, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 120, 135, 68, 111, 119, 148, 95, 107, 69, 54, 121, 119)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 125, 135, 68, 108, 119, 148, 95, 116, 55, 70, 92, 118)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 107, 116, 132, 77, 88, 119, 148, 95, 107, 99, 64, 146, 96)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 93, 131, 146, 79, 81, 119, 148, 95, 96, 80, 65, 132, 89)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 84, 145, 130, 108, 82, 119, 148, 95, 96, 75, 65, 132, 92)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 93, 101, 136, 54, 104, 119, 148, 95, 93, 84, 68, 123, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 120, 135, 68, 111, 119, 148, 95, 107, 69, 54, 121, 119)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 104, 125, 135, 68, 108, 119, 148, 95, 116, 55, 70, 92, 118)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 107, 116, 132, 77, 88, 119, 148, 95, 107, 99, 64, 146, 96)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 93, 131, 146, 79, 81, 119, 148, 95, 96, 80, 65, 132, 89)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 100, 84, 145, 130, 108, 82, 119, 148, 95, 96, 75, 65, 132, 92)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(79, 49, 99, 93, 101, 136, 54, 104, 119, 148, 95, 93, 84, 68, 123, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(76, 40, 101, 97, 105, 143, 55, 100, 119, 163, 95, 98, 99, 59, 158, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(85, 38, 102, 99, 107, 150, 44, 100, 115, 162, 96, 99, 94, 50, 159, 98)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(85, 38, 102, 102, 110, 73, 116, 101, 115, 162, 96, 106, 91, 122, 84, 99)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Squat_walk'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SQUAT_WALK'] + "')\n";
  return code;
}

Blockly.Blocks['Split_leg'] = {
  init: function () {
    this.jsonInit({
      type: 'Split_leg',
      message0: '%{BKY_SPLIT_LEG}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Split_leg'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(53)',
    'MOTOmove16(101, 101, 101, 95, 120, 119, 85, 95, 135, 104, 99, 105, 80, 81, 115, 105)',
    'MOTOwait()',
    'DelayMs(250)',
    'MOTOsetspeed(25)',
    'MOTOmove16(145, 155, 105, 90, 132, 138, 75, 108, 55, 45, 95, 105, 75, 85, 108, 117)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(145, 155, 105, 78, 130, 138, 75, 110, 55, 45, 95, 110, 70, 62, 125, 111)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(100, 75, 100, 50, 130, 138, 75, 80, 45, 33, 95, 150, 70, 62, 125, 111)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(100, 125, 100, 30, 130, 138, 75, 104, 45, 33, 95, 170, 70, 62, 125, 80)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 140, 100, 15, 130, 138, 75, 110, 45, 43, 95, 183, 70, 62, 125, 80)',
    'MOTOwait()',
    'DelayMs(900)',
    'MOTOsetspeed(14)',
    'MOTOmove16(100, 140, 100, 15, 130, 138, 75, 110, 99, 98, 101, 188, 116, 164, 66, 98)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(14)',
    'MOTOmove16(100, 140, 100, 15, 130, 138, 75, 110, 156, 15, 100, 186, 66, 69, 115, 97)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 140, 100, 15, 130, 138, 75, 110, 99, 98, 101, 188, 116, 164, 66, 98)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 140, 100, 15, 130, 138, 75, 110, 156, 15, 100, 186, 66, 69, 115, 97)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 140, 100, 15, 130, 138, 75, 110, 99, 98, 101, 188, 116, 164, 66, 98)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 125, 100, 30, 130, 138, 75, 57, 99, 98, 101, 170, 70, 62, 125, 143)',
    'MOTOwait()',
    'MOTOsetspeed(45)',
    'MOTOmove16(100, 100, 100, 14, 128, 143, 59, 55, 100, 100, 100, 186, 72, 67, 141, 145)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(103, 39, 113, 74, 145, 139, 62, 74, 97, 161, 87, 126, 55, 61, 138, 126)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(52)',
    'MOTOmove16(85, 50, 130, 100, 140, 145, 67, 100, 115, 150, 70, 100, 60, 55, 134, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(85, 50, 130, 100, 132, 146, 67, 100, 115, 150, 70, 100, 68, 54, 134, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(20)',
    'MOTOmove16(145, 155, 105, 84, 132, 138, 75, 100, 55, 45, 95, 105, 75, 85, 108, 117)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(81, 107, 101, 100, 125, 144, 57, 100, 119, 93, 99, 100, 75, 56, 143, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Split_leg'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SPLIT_LEG'] + "')\n";
  return code;
}

Blockly.Blocks['Press_right_leg'] = {
  init: function () {
    this.jsonInit({
      type: 'Press_right_leg',
      message0: '%{BKY_PRESS_RIGHT_LEG}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Press_right_leg'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(10, 85, 100, 78, 121, 129, 76, 87, 112, 150, 95, 133, 107, 143, 81, 140)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 99, 78, 121, 140, 52, 92, 109, 156, 93, 133, 107, 143, 82, 146)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(10, 85, 100, 78, 121, 129, 76, 87, 112, 150, 95, 133, 107, 143, 81, 140)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 100, 78, 121, 129, 76, 87, 112, 152, 93, 133, 107, 143, 81, 140)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 99, 78, 121, 144, 52, 92, 109, 156, 93, 133, 107, 143, 82, 146)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 100, 78, 121, 129, 76, 87, 112, 152, 93, 133, 107, 143, 81, 140)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 99, 78, 121, 144, 52, 92, 109, 156, 93, 133, 107, 143, 82, 146)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 100, 78, 121, 129, 76, 87, 112, 152, 93, 133, 107, 143, 81, 140)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 99, 78, 121, 144, 52, 92, 109, 156, 93, 133, 107, 143, 82, 146)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(10, 85, 100, 78, 121, 129, 76, 87, 112, 152, 93, 133, 107, 143, 81, 140)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(250)',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Press_right_leg'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['PRESS_RIGHT_LEG'] + "')\n";
  return code;
}

Blockly.Blocks['Press_left_leg'] = {
  init: function () {
    this.jsonInit({
      type: 'Press_left_leg',
      message0: '%{BKY_PRESS_LEFT_LEG}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Press_left_leg'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 63, 190, 114, 89, 122, 79, 71, 124, 113)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 59, 190, 114, 89, 122, 79, 60, 148, 108)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 63, 190, 114, 89, 122, 79, 71, 124, 113)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 59, 190, 114, 89, 122, 79, 60, 148, 108)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 63, 190, 114, 89, 122, 79, 71, 124, 113)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 59, 190, 114, 89, 122, 79, 60, 148, 108)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 63, 190, 114, 89, 122, 79, 71, 124, 113)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 59, 190, 114, 89, 122, 79, 60, 148, 108)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(81, 44, 104, 80, 100, 45, 125, 63, 190, 114, 89, 122, 79, 71, 124, 113)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(250)',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Press_left_leg'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['PRESS_LEFT_LEG'] + "')\n";
  return code;
}

Blockly.Blocks['Hands_up'] = {
  init: function () {
    this.jsonInit({
      type: 'Hands_up',
      message0: '%{BKY_HANDS_UP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Hands_up'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 185, 100, 76, 27, 142, 100, 120, 170, 15, 100, 124, 173, 58, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(28)',
    'MOTOmove16(50, 20, 140, 100, 88, 55, 123, 100, 150, 180, 60, 100, 114, 145, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(50, 20, 140, 100, 76, 27, 141, 100, 150, 180, 60, 100, 124, 173, 60, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(130, 170, 60, 100, 76, 27, 142, 100, 70, 30, 140, 100, 124, 173, 61, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(42)',
    'MOTOmove16(130, 170, 60, 100, 86, 55, 124, 100, 70, 30, 140, 100, 114, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(90, 30, 130, 100, 90, 55, 124, 100, 110, 170, 70, 100, 110, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Hands_up'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['HANDS_UP'] + "')\n";
  return code;
}

Blockly.Blocks['Right_leg_move'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_leg_move',
      message0: '%{BKY_RIGHT_LEG_MOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_leg_move'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(163, 97, 101, 98, 93, 56, 124, 102, 40, 112, 101, 102, 107, 145, 76, 102)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(14)',
    'MOTOmove16(163, 97, 101, 97, 93, 55, 123, 104, 40, 112, 101, 107, 109, 152, 71, 115)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(60)',
    'MOTOmove16(165, 98, 10, 102, 93, 55, 123, 109, 40, 112, 190, 114, 91, 149, 60, 121)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(163, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 31, 100, 100, 93, 56, 124, 100, 121, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_leg_move'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_LEG_MOVE'] + "')\n";
  return code;
}

Blockly.Blocks['Left_leg_Move'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_leg_Move',
      message0: '%{BKY_LEFT_LEG_MOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_leg_Move'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(163, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(14)',
    'MOTOmove16(163, 97, 101, 93, 91, 48, 129, 85, 40, 112, 101, 103, 107, 145, 77, 96)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(60)',
    'MOTOmove16(165, 98, 10, 86, 113, 58, 142, 78, 40, 112, 190, 96, 107, 145, 77, 93)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(163, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 31, 100, 100, 93, 56, 124, 100, 121, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_leg_Move'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_LEG_MOVE'] + "')\n";
  return code;
}

Blockly.Blocks['Hands_move'] = {
  init: function () {
    this.jsonInit({
      type: 'Hands_move',
      message0: '%{BKY_HANDS_MOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Hands_move'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 95, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(101, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 182, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(12, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(56)',
    'MOTOmove16(163, 97, 101, 100, 93, 56, 124, 100, 40, 112, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(163, 97, 101, 100, 93, 56, 124, 100, 107, 114, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(89, 93, 101, 100, 93, 56, 124, 100, 107, 114, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(89, 93, 101, 100, 93, 56, 124, 100, 107, 176, 101, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 31, 100, 100, 93, 56, 124, 100, 121, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Hands_move'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['HANDS_MOVE'] + "')\n";
  return code;
}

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

Blockly.Blocks['Lane_change'] = {
  init: function () {
    this.jsonInit({
      type: 'Lane_change',
      message0: '%{BKY_LANE_CHANGE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Lane_change'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 99, 100, 93, 57, 125, 101, 107, 190, 21, 101, 107, 144, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 99, 100, 93, 57, 125, 101, 141, 190, 17, 101, 107, 144, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 99, 100, 93, 57, 125, 101, 107, 190, 21, 101, 107, 144, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 99, 100, 93, 57, 125, 101, 141, 190, 17, 101, 107, 144, 77, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Lane_change'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LANE_CHANGE'] + "')\n";
  return code;
}

Blockly.Blocks['Right_side_move'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_side_move',
      message0: '%{BKY_RIGHT_SIDE_MOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_side_move'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,30,30,60,30,60)',
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 95, 120, 170, 100, 110, 107, 145, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(95, 185, 100, 92, 93, 55, 124, 94, 190, 113, 100, 108, 107, 145, 76, 106)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(40)',
    'MOTOmove16(95, 185, 100, 107, 93, 55, 124, 83, 190, 113, 100, 123, 80, 95, 106, 106)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(45)',
    'MOTOmove16(95, 185, 100, 92, 93, 55, 124, 92, 190, 113, 100, 108, 107, 145, 76, 108)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(40)',
    'MOTOmove16(135, 165, 100, 107, 93, 55, 124, 84, 190, 113, 100, 123, 80, 95, 106, 106)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(47)',
    'MOTOmove16(95, 185, 100, 92, 93, 55, 124, 92, 190, 113, 100, 108, 107, 145, 76, 108)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 98, 120, 170, 100, 92, 107, 145, 76, 102)',
    'MOTOwait()',
    'DelayMs(250)',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_side_move'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_SIDE_MOVE'] + "')\n";
  return code;
}

Blockly.Blocks['Right_Back'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_Back',
      message0: '%{BKY_RIGHT_BACK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_Back'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(68, 30, 70, 101, 93, 57, 124, 102, 107, 36, 50, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(93, 36, 69, 101, 93, 57, 124, 102, 70, 36, 49, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_Back'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_BACK'] + "')\n";
  return code;
}

Blockly.Blocks['Right_Roll'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_Roll',
      message0: '%{BKY_RIGHT_ROLL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_Roll'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60)',
    'MOTOrigid16(60,60,60,60,70,70,70,60,60,60,60,60,70,70,70,60)',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 97, 55, 124, 100, 120, 170, 100, 100, 103, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(140, 150, 105, 100, 137, 140, 83, 100, 60, 50, 95, 100, 63, 60, 117, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(145, 155, 105, 95, 125, 115, 83, 83, 55, 45, 95, 110, 63, 60, 117, 92)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(170, 151, 103, 90, 140, 140, 83, 89, 30, 49, 97, 122, 55, 64, 117, 90)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(170, 151, 103, 50, 135, 140, 83, 89, 30, 49, 97, 150, 58, 60, 117, 94)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(170, 151, 103, 30, 135, 140, 83, 120, 30, 49, 97, 170, 57, 60, 117, 96)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(170, 151, 103, 17, 135, 140, 83, 120, 30, 49, 97, 185, 60, 60, 117, 90)',
    'MOTOwait()',
    'DelayMs(700)',
    'MOTOsetspeed(49)',
    'MOTOmove16(145, 120, 105, 32, 138, 140, 77, 120, 55, 80, 95, 185, 70, 60, 117, 80)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(135, 120, 105, 17, 135, 140, 75, 105, 65, 80, 95, 100, 73, 73, 117, 114)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 50, 105, 87, 132, 138, 77, 107, 120, 150, 95, 100, 80, 90, 117, 118)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(80, 50, 100, 98, 132, 140, 77, 97, 120, 150, 100, 102, 68, 60, 117, 103)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_Roll'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_ROLL'] + "')\n";
  return code;
}

Blockly.Blocks['Right_turn_signal'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_turn_signal',
      message0: '%{BKY_RIGHT_TURN_SIGNAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_turn_signal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(88, 10, 186, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(88, 10, 186, 100, 93, 55, 124, 100, 123, 190, 46, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(88, 10, 186, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(88, 10, 186, 100, 93, 55, 124, 100, 123, 190, 46, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(88, 10, 186, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_turn_signal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_TURN_SIGNAL'] + "')\n";
  return code;
}

Blockly.Blocks['Back_cheer'] = {
  init: function () {
    this.jsonInit({
      type: 'Back_cheer',
      message0: '%{BKY_BACK_CHEER}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Back_cheer'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(90, 100, 185, 101, 38, 131, 42, 100, 110, 100, 15, 99, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(90, 100, 185, 100, 38, 131, 42, 100, 110, 100, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'DelayMs(400)',
    'MOTOsetspeed(52)',
    'MOTOmove16(50, 20, 185, 100, 38, 131, 42, 100, 150, 180, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 70, 185, 100, 38, 131, 42, 100, 120, 130, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(50, 20, 185, 100, 38, 131, 42, 100, 150, 180, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 70, 185, 100, 38, 131, 42, 100, 120, 130, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(50, 20, 185, 100, 38, 131, 42, 100, 150, 180, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 70, 185, 100, 38, 131, 42, 100, 120, 130, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(50, 20, 185, 100, 38, 131, 42, 100, 150, 180, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 70, 185, 100, 38, 131, 42, 100, 120, 130, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(50, 20, 185, 100, 38, 131, 42, 100, 150, 180, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 70, 185, 100, 38, 131, 42, 100, 120, 130, 15, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 70, 100, 100, 38, 131, 42, 100, 120, 130, 100, 100, 162, 69, 156, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(90, 40, 100, 100, 80, 130, 55, 100, 110, 160, 100, 100, 120, 70, 145, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 40, 100, 99, 110, 120, 79, 100, 120, 160, 100, 101, 90, 80, 121, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Back_cheer'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BACK_CHEER'] + "')\n";
  return code;
}

Blockly.Blocks['Back_Stretch_arm'] = {
  init: function () {
    this.jsonInit({
      type: 'Back_Stretch_arm',
      message0: '%{BKY_BACK_STRETCH_ARM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Back_Stretch_arm'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,75,45,45,75,75,25,25,25,75,45,45,75,75)',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 125, 80, 124, 100, 120, 170, 100, 100, 75, 120, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(100, 100, 100, 100, 125, 80, 124, 100, 100, 100, 100, 100, 75, 120, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 190, 100, 125, 80, 124, 100, 100, 100, 10, 100, 75, 120, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 12, 190, 100, 125, 85, 124, 100, 100, 188, 10, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 190, 100, 125, 85, 124, 100, 100, 100, 10, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 100, 100, 100, 125, 85, 124, 100, 100, 100, 100, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 125, 85, 124, 100, 120, 170, 100, 100, 75, 115, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Back_Stretch_arm'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BACK_STRETCH_ARM'] + "')\n";
  return code;
}

Blockly.Blocks['Back_flip'] = {
  init: function () {
    this.jsonInit({
      type: 'Back_flip',
      message0: '%{BKY_BACK_FLIP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Back_flip'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60)',
    'MOTOsetspeed(50)',
    'MOTOmove16(70, 50, 80, 100, 25, 133, 40, 98, 130, 150, 120, 100, 175, 65, 161, 102)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(45, 50, 45, 100, 23, 151, 68, 100, 155, 150, 155, 100, 177, 49, 130, 102)',
    'MOTOwait()',
    'MOTOsetspeed(45)',
    'MOTOmove16(70, 50, 35, 100, 160, 11, 121, 97, 130, 150, 165, 100, 40, 186, 81, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(70, 50, 10, 100, 160, 19, 92, 96, 130, 150, 190, 100, 40, 180, 108, 100)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(30, 135, 187, 100, 162, 23, 100, 97, 170, 65, 10, 100, 40, 180, 95, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(30, 135, 190, 90, 80, 80, 70, 100, 170, 65, 10, 110, 120, 120, 130, 100)',
    'MOTOwait()',
    'DelayMs(50)',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 10, 160, 63, 162, 145, 33, 75, 110, 190, 40, 137, 38, 55, 167, 125)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 15, 155, 100, 162, 145, 55, 100, 110, 185, 45, 100, 38, 55, 145, 100)',
    'MOTOwait()',
    'MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 15, 155, 100, 162, 145, 55, 100, 110, 185, 45, 100, 38, 55, 145, 100)',
    'MOTOwait()',
    'DelayMs(50)',
    'MOTOsetspeed(42)',
    'MOTOmove16(90, 15, 140, 100, 162, 175, 50, 100, 110, 185, 60, 100, 38, 25, 150, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 113, 100, 155, 175, 62, 100, 120, 170, 87, 100, 45, 25, 138, 100)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 100, 142, 145, 77, 100, 120, 170, 100, 100, 58, 55, 123, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Back_flip'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BACK_FLIP'] + "')\n";
  return code;
}

Blockly.Blocks['Sit'] = {
  init: function () {
    this.jsonInit({
      type: 'Sit',
      message0: '%{BKY_SIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Sit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(1500)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 31, 100, 100, 95, 130, 60, 100, 121, 171, 100, 100, 105, 70, 140, 100)',
    'MOTOwait()',
    'DelayMs(3500)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Sit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SIT'] + "')\n";
  return code;
}

Blockly.Blocks['Spread_wings'] = {
  init: function () {
    this.jsonInit({
      type: 'Spread_wings',
      message0: '%{BKY_SPREAD_WINGS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Spread_wings'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(78, 105, 99, 99, 92, 56, 124, 99, 121, 90, 100, 101, 106, 142, 75, 99)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(100, 100, 100, 89, 92, 58, 122, 82, 100, 100, 100, 93, 102, 133, 86, 91)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(100, 100, 100, 90, 98, 69, 114, 86, 100, 100, 100, 93, 102, 133, 86, 88)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(100, 100, 100, 85, 115, 95, 102, 90, 100, 100, 100, 88, 98, 145, 74, 87)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(100, 100, 130, 85, 105, 145, 79, 90, 100, 100, 70, 93, 71, 128, 77, 87)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(100, 100, 170, 85, 54, 55, 102, 90, 100, 100, 30, 93, 62, 165, 53, 87)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(140, 150, 170, 85, 54, 55, 102, 90, 60, 50, 30, 93, 50, 170, 48, 88)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(70, 50, 170, 85, 54, 55, 102, 90, 130, 150, 30, 93, 55, 170, 48, 86)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(32)',
    'MOTOmove16(100, 100, 170, 85, 54, 55, 102, 90, 100, 100, 30, 93, 50, 170, 48, 86)',
    'MOTOwait()',
    'MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,60,60,60,60,70)',
    'MOTOsetspeed(32)',
    'MOTOmove16(100, 100, 170, 89, 61, 94, 101, 88, 100, 100, 30, 93, 77, 165, 57, 89)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(25)',
    'MOTOmove16(100, 100, 130, 85, 105, 145, 53, 90, 100, 100, 70, 93, 85, 131, 83, 87)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(100, 100, 100, 85, 111, 86, 96, 85, 100, 100, 100, 93, 103, 142, 78, 87)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(100, 100, 100, 89, 92, 50, 121, 85, 100, 100, 100, 93, 102, 139, 83, 92)',
    'MOTOwait()',
    'MOTOrigid16(40,40,40,60,60,60,60,40,40,40,40,60,60,60,60,60)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 35, 100, 100, 93, 55, 124, 100, 120, 165, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Spread_wings'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SPREAD_WINGS'] + "')\n";
  return code;
}

Blockly.Blocks['Hands_swing'] = {
  init: function () {
    this.jsonInit({
      type: 'Hands_swing',
      message0: '%{BKY_HANDS_SWING}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Hands_swing'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(11)',
    'MOTOmove16(80, 40, 100, 90, 91, 48, 129, 88, 120, 160, 100, 92, 107, 146, 76, 92)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(90, 40, 100, 86, 95, 60, 120, 85, 110, 160, 100, 98, 107, 146, 76, 88)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(90, 70, 100, 84, 94, 54, 126, 80, 110, 130, 100, 98, 102, 137, 81, 92)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(100, 100, 100, 97, 93, 55, 124, 98, 100, 100, 100, 103, 107, 145, 76, 102)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(100, 100, 100, 97, 93, 55, 124, 98, 100, 100, 100, 103, 107, 145, 76, 102)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 100, 187, 101, 106, 81, 108, 108, 99, 101, 190, 107, 106, 145, 76, 114)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 99, 10, 116, 98, 61, 122, 102, 99, 100, 13, 122, 90, 115, 90, 108)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 100, 187, 93, 94, 55, 124, 86, 99, 101, 190, 99, 94, 119, 92, 92)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 99, 10, 78, 110, 85, 110, 92, 99, 100, 13, 84, 102, 139, 78, 98)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 100, 187, 101, 106, 81, 108, 108, 99, 101, 190, 107, 106, 145, 76, 114)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 99, 10, 116, 98, 61, 122, 102, 99, 100, 13, 122, 90, 115, 90, 108)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 100, 187, 93, 94, 55, 124, 86, 99, 101, 190, 99, 94, 119, 92, 92)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 99, 10, 78, 110, 85, 110, 92, 99, 100, 13, 84, 102, 139, 78, 98)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(101, 100, 187, 101, 106, 81, 108, 108, 99, 101, 190, 107, 106, 145, 76, 114)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(100, 100, 100, 102, 93, 55, 124, 98, 100, 100, 100, 98, 107, 145, 76, 102)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Hands_swing'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['HANDS_SWING'] + "')\n";
  return code;
}

Blockly.Blocks['R&L_shake'] = {
  init: function () {
    this.jsonInit({
      type: 'R&L_shake',
      message0: '%{BKY_R&L_SHAKE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['R&L_shake'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 110, 100, 100, 93, 55, 124, 100, 170, 170, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(90, 60, 100, 100, 93, 55, 124, 100, 190, 165, 15, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 110, 100, 100, 93, 55, 124, 100, 170, 170, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(90, 60, 100, 100, 93, 55, 124, 100, 190, 165, 15, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(120, 120, 100, 100, 93, 55, 124, 100, 190, 170, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 80, 100, 100, 93, 55, 124, 100, 190, 165, 15, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(120, 120, 100, 100, 93, 55, 124, 100, 190, 170, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 80, 100, 100, 93, 55, 124, 100, 190, 165, 15, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(120, 120, 100, 100, 93, 55, 124, 100, 190, 170, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(90, 80, 100, 100, 93, 55, 124, 100, 190, 165, 15, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(90, 40, 100, 100, 93, 55, 124, 100, 190, 165, 15, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(20, 35, 165, 100, 93, 55, 124, 100, 110, 120, 130, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(30, 30, 180, 100, 93, 55, 124, 100, 100, 90, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(10, 35, 185, 100, 93, 55, 124, 100, 110, 140, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(30, 30, 180, 100, 93, 55, 124, 100, 100, 90, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 35, 185, 100, 93, 55, 124, 100, 110, 140, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 30, 180, 100, 93, 55, 124, 100, 80, 80, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 35, 185, 100, 93, 55, 124, 100, 110, 120, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 30, 180, 100, 93, 55, 124, 100, 80, 80, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 35, 185, 100, 93, 55, 124, 100, 110, 120, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 30, 180, 100, 93, 55, 124, 100, 80, 80, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(53)',
    'MOTOmove16(20, 35, 185, 100, 93, 55, 124, 100, 110, 120, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(49, 26, 186, 100, 93, 55, 124, 100, 158, 164, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(250)',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['R&L_shake'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['R&L_SHAKE'] + "')\n";
  return code;
}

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

Blockly.Blocks['Left_Back'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_Back',
      message0: '%{BKY_LEFT_BACK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_Back'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(117, 168, 140, 101, 93, 57, 124, 102, 141, 154, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 149, 140, 101, 93, 57, 124, 102, 158, 155, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 168, 140, 101, 93, 57, 124, 102, 141, 154, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 149, 140, 101, 93, 57, 124, 102, 158, 155, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 168, 140, 101, 93, 57, 124, 102, 141, 154, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 149, 140, 101, 93, 57, 124, 102, 158, 155, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 168, 140, 101, 93, 57, 124, 102, 141, 154, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 149, 140, 101, 93, 57, 124, 102, 158, 155, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 168, 140, 101, 93, 57, 124, 102, 141, 154, 125, 101, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(32)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_Back'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_BACK'] + "')\n";
  return code;
}

Blockly.Blocks['Left_Roll'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_Roll',
      message0: '%{BKY_LEFT_ROLL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_Roll'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60)',
    'MOTOrigid16(60,60,60,60,70,70,70,60,60,60,60,60,70,70,70,60)',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 97, 55, 124, 100, 120, 170, 100, 100, 103, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(140, 150, 105, 100, 137, 140, 83, 100, 60, 50, 95, 100, 63, 60, 117, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(145, 155, 105, 85, 137, 140, 83, 118, 55, 45, 95, 105, 75, 85, 117, 117)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(190, 157, 103, 70, 145, 136, 83, 120, 10, 49, 97, 115, 60, 60, 117, 111)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(190, 157, 103, 50, 142, 140, 83, 116, 10, 49, 97, 150, 65, 60, 117, 111)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(190, 157, 103, 30, 143, 140, 83, 114, 10, 49, 97, 170, 65, 60, 117, 80)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(190, 157, 103, 15, 140, 140, 83, 120, 10, 49, 97, 183, 65, 60, 117, 80)',
    'MOTOwait()',
    'DelayMs(700)',
    'MOTOsetspeed(49)',
    'MOTOmove16(145, 120, 105, 15, 130, 140, 83, 130, 55, 80, 95, 168, 62, 60, 117, 80)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(135, 120, 105, 100, 127, 127, 83, 86, 65, 80, 95, 183, 65, 60, 117, 95)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 50, 105, 100, 120, 110, 83, 82, 120, 150, 95, 113, 68, 62, 117, 93)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(80, 50, 100, 98, 132, 140, 83, 97, 120, 150, 100, 102, 68, 60, 117, 103)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_Roll'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_ROLL'] + "')\n";
  return code;
}

Blockly.Blocks['Left_squat_walk'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_squat_walk',
      message0: '%{BKY_LEFT_SQUAT_WALK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_squat_walk'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 97, 107, 145, 41, 99, 120, 170, 99, 99, 95, 59, 161, 98)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 95, 123, 145, 63, 86, 120, 170, 100, 100, 80, 59, 145, 90)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 90, 116, 145, 55, 90, 120, 170, 100, 110, 73, 58, 145, 110)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 124, 142, 55, 108, 120, 170, 100, 105, 67, 55, 135, 120)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 95, 123, 147, 63, 86, 120, 170, 100, 100, 80, 58, 145, 90)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 90, 116, 145, 55, 90, 120, 170, 100, 110, 73, 58, 145, 110)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 124, 142, 55, 108, 120, 170, 100, 105, 67, 55, 135, 120)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 95, 123, 147, 63, 86, 120, 170, 100, 100, 80, 58, 145, 90)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 90, 116, 145, 55, 90, 120, 170, 100, 110, 73, 58, 145, 110)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 124, 142, 55, 108, 120, 170, 100, 105, 67, 55, 135, 120)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 95, 123, 147, 63, 86, 120, 170, 100, 100, 80, 58, 145, 90)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(80, 30, 100, 90, 116, 145, 55, 90, 120, 170, 100, 110, 73, 58, 145, 110)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 30, 100, 100, 124, 142, 55, 108, 120, 170, 100, 105, 67, 55, 135, 120)',
    'MOTOwait()',
    'MOTOsetspeed(34)',
    'MOTOmove16(80, 30, 100, 97, 107, 145, 41, 99, 120, 170, 99, 99, 95, 58, 161, 98)',
    'MOTOwait()',
    'MOTOsetspeed(34)',
    'MOTOmove16(81, 31, 101, 100, 93, 55, 124, 100, 120, 171, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_squat_walk'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_SQUAT_WALK'] + "')\n";
  return code;
}

Blockly.Blocks['Turn_left_signal'] = {
  init: function () {
    this.jsonInit({
      type: 'Turn_left_signal',
      message0: '%{BKY_TURN_LEFT_SIGNAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Turn_left_signal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 112, 190, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(77, 10, 154, 100, 93, 55, 124, 100, 112, 190, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 112, 190, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(77, 10, 154, 100, 93, 55, 124, 100, 112, 190, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 112, 190, 14, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Turn_left_signal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['TURN_LEFT_SIGNAL'] + "')\n";
  return code;
}

Blockly.Blocks['Pending_left_turn_signal'] = {
  init: function () {
    this.jsonInit({
      type: 'Pending_left_turn_signal',
      message0: '%{BKY_PENDING_LEFT_TURN_SIGNAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Pending_left_turn_signal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(93, 64, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(93, 36, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(93, 64, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(93, 36, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Pending_left_turn_signal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['PENDING_LEFT_TURN_SIGNAL'] + "')\n";
  return code;
}

Blockly.Blocks['Celebrate'] = {
  init: function () {
    this.jsonInit({
      type: 'Celebrate',
      message0: '%{BKY_CELEBRATE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Celebrate'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(129, 170, 101, 100, 93, 55, 124, 100, 70, 30, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(103, 162, 101, 100, 93, 55, 124, 100, 97, 32, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(129, 170, 101, 100, 93, 55, 124, 100, 70, 30, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(103, 162, 101, 100, 93, 55, 124, 100, 97, 32, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(129, 170, 101, 100, 93, 55, 124, 100, 70, 30, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(103, 162, 101, 100, 93, 55, 124, 100, 97, 32, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(129, 170, 101, 100, 93, 55, 124, 100, 70, 30, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(103, 162, 101, 100, 93, 55, 124, 100, 97, 32, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(129, 170, 101, 100, 93, 55, 124, 100, 70, 30, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(81, 31, 101, 100, 93, 55, 124, 100, 120, 171, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Celebrate'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['CELEBRATE'] + "')\n";
  return code;
}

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

Blockly.Blocks['Clap_hands'] = {
  init: function () {
    this.jsonInit({
      type: 'Clap_hands',
      message0: '%{BKY_CLAP_HANDS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Clap_hands'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(81, 30, 157, 100, 93, 55, 124, 100, 120, 180, 12, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(58, 10, 169, 100, 93, 55, 124, 100, 142, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(75, 10, 169, 100, 93, 55, 124, 100, 128, 190, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(81, 30, 157, 100, 93, 55, 124, 100, 120, 180, 12, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Clap_hands'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['CLAP_HANDS'] + "')\n";
  return code;
}

Blockly.Blocks['Touch_head'] = {
  init: function () {
    this.jsonInit({
      type: 'Touch_head',
      message0: '%{BKY_TOUCH_HEAD}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Touch_head'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 45, 50, 100, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(81, 30, 100, 99, 93, 57, 124, 101, 90, 50, 101, 101, 107, 146, 77, 101)',
    'MOTOwait()',
    'DelayMs(600)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Touch_head'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['TOUCH_HEAD'] + "')\n";
  return code;
}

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

Blockly.Blocks['Wave_hands'] = {
  init: function () {
    this.jsonInit({
      type: 'Wave_hands',
      message0: '%{BKY_WAVE_HANDS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Wave_hands'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(125, 175, 100, 100, 93, 55, 124, 99, 75, 25, 105, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(136)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 120, 100, 93, 55, 124, 99, 75, 25, 135, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(130)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 100, 100, 93, 55, 124, 100, 85, 25, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(136)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 65, 100, 93, 55, 124, 100, 85, 25, 80, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(110)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 100, 100, 93, 55, 124, 100, 85, 25, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(161)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 120, 100, 93, 55, 124, 99, 75, 25, 135, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(130)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 100, 100, 93, 55, 124, 100, 85, 25, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(136)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 65, 100, 93, 55, 124, 100, 85, 25, 80, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(110)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 100, 100, 93, 55, 124, 100, 85, 25, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(161)',
    'MOTOsetspeed(35)',
    'MOTOmove16(120, 175, 100, 100, 93, 55, 124, 100, 85, 25, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Wave_hands'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['WAVE_HANDS'] + "')\n";
  return code;
}

Blockly.Blocks['Shake_hand'] = {
  init: function () {
    this.jsonInit({
      type: 'Shake_hand',
      message0: '%{BKY_SHAKE_HAND}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Shake_hand'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 56, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 56, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 56, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 141, 181, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Shake_hand'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SHAKE_HAND'] + "')\n";
  return code;
}

Blockly.Blocks['Swing_arms'] = {
  init: function () {
    this.jsonInit({
      type: 'Swing_arms',
      message0: '%{BKY_SWING_ARMS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Swing_arms'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 120, 158, 101, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 108, 187, 20, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(42)',
    'MOTOmove16(100, 13, 184, 95, 93, 56, 124, 95, 121, 159, 102, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 120, 158, 101, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(50)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Swing_arms'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SWING_ARMS'] + "')\n";
  return code;
}

Blockly.Blocks['Shake_arm'] = {
  init: function () {
    this.jsonInit({
      type: 'Shake_arm',
      message0: '%{BKY_SHAKE_ARM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Shake_arm'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 96, 100, 77, 95, 57, 124, 77, 104, 102, 100, 119, 107, 145, 78, 123)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(77, 64, 100, 74, 95, 57, 124, 71, 39, 119, 101, 102, 82, 94, 107, 103)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(117, 154, 100, 100, 93, 56, 124, 100, 120, 170, 100, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(117, 154, 100, 100, 93, 55, 122, 108, 120, 163, 100, 107, 109, 152, 71, 115)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(115, 156, 100, 102, 93, 56, 122, 107, 72, 52, 99, 109, 99, 157, 57, 120)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(25, 68, 99, 100, 93, 56, 124, 100, 177, 132, 100, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 120, 170, 100, 100, 107, 145, 77, 101)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Shake_arm'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SHAKE_ARM'] + "')\n";
  return code;
}

Blockly.Blocks['Salute_two'] = {
  init: function () {
    this.jsonInit({
      type: 'Salute_two',
      message0: '%{BKY_SALUTE_TWO}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Salute_two'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(68)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 47, 49, 103, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(2000)',
    'MOTOsetspeed(64)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Salute_two'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SALUTE_TWO'] + "')\n";
  return code;
}

Blockly.Blocks['Salute_one'] = {
  init: function () {
    this.jsonInit({
      type: 'Salute_one',
      message0: '%{BKY_SALUTE_ONE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Salute_one'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(64)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 59, 31, 130, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(2000)',
    'MOTOsetspeed(64)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Salute_one'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SALUTE_ONE'] + "')\n";
  return code;
}

Blockly.Blocks['Beat_drum'] = {
  init: function () {
    this.jsonInit({
      type: 'Beat_drum',
      message0: '%{BKY_BEAT_DRUM}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Beat_drum'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(79, 30, 138, 100, 93, 55, 124, 100, 121, 170, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 38, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(27, 40, 139, 100, 93, 55, 124, 100, 170, 182, 20, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(24)',
    'MOTOmove16(79, 30, 138, 100, 93, 55, 124, 100, 121, 170, 19, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Beat_drum'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BEAT_DRUM'] + "')\n";
  return code;
}

Blockly.Blocks['Oblique_Embrace'] = {
  init: function () {
    this.jsonInit({
      type: 'Oblique_Embrace',
      message0: '%{BKY_OBLIQUE_EMBRACE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Oblique_Embrace'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 60, 100, 90, 91, 48, 129, 88, 120, 150, 40, 92, 107, 146, 76, 92)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 60, 100, 90, 94, 55, 124, 85, 120, 150, 40, 98, 102, 135, 81, 92)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 50, 160, 75, 109, 85, 108, 90, 120, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(50, 50, 160, 75, 109, 85, 108, 90, 150, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(80, 55, 160, 75, 109, 85, 108, 90, 120, 145, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(50, 50, 160, 75, 109, 85, 108, 90, 150, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(80, 55, 160, 75, 109, 85, 108, 90, 120, 145, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(50, 50, 160, 75, 109, 85, 108, 90, 150, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(80, 55, 160, 75, 109, 85, 108, 90, 120, 145, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(50, 50, 160, 75, 109, 85, 108, 90, 150, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(80, 55, 160, 75, 109, 85, 108, 90, 120, 145, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(50, 50, 160, 75, 109, 85, 108, 90, 150, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(80, 55, 160, 75, 109, 85, 108, 90, 120, 145, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(50, 50, 160, 75, 109, 85, 108, 90, 150, 150, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(17)',
    'MOTOmove16(80, 55, 160, 75, 109, 85, 108, 90, 120, 145, 12, 82, 102, 141, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 40, 100, 90, 94, 55, 124, 85, 120, 140, 40, 98, 102, 135, 81, 92)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 40, 100, 90, 91, 48, 129, 88, 110, 140, 60, 92, 107, 146, 76, 92)',
    'MOTOwait()',
    'MOTOsetspeed(21)',
    'MOTOmove16(80, 40, 100, 95, 93, 54, 125, 95, 110, 140, 60, 92, 107, 146, 76, 91)',
    'MOTOwait()',
    'MOTOsetspeed(11)',
    'MOTOmove16(80, 30, 100, 98, 93, 55, 124, 95, 120, 170, 100, 102, 107, 145, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(11)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Oblique_Embrace'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['OBLIQUE_EMBRACE'] + "')\n";
  return code;
}

Blockly.Blocks['LOVE-Flag_language_LOVE'] = {
  init: function () {
    this.jsonInit({
      type: 'LOVE-Flag_language_LOVE',
      message0: '%{BKY_LOVE-FLAG_LANGUAGE_LOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['LOVE-Flag_language_LOVE'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(98, 132, 101, 100, 93, 55, 124, 100, 105, 149, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(126, 170, 58, 100, 93, 55, 124, 100, 105, 108, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(93, 46, 97, 100, 93, 55, 124, 100, 111, 25, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(92, 134, 98, 100, 93, 55, 124, 100, 110, 178, 101, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(1500)',
    'MOTOsetspeed(34)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['LOVE-Flag_language_LOVE'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LOVE-FLAG_LANGUAGE_LOVE'] + "')\n";
  return code;
}

Blockly.Blocks['SOS-Flag_Language_SOS'] = {
  init: function () {
    this.jsonInit({
      type: 'SOS-Flag_Language_SOS',
      message0: '%{BKY_SOS-FLAG_LANGUAGE_SOS}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['SOS-Flag_Language_SOS'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(92, 55, 99, 100, 93, 55, 124, 100, 106, 104, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(136, 172, 58, 100, 93, 55, 124, 100, 106, 104, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(92, 55, 99, 100, 93, 55, 124, 100, 106, 104, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(1500)',
    'MOTOsetspeed(34)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['SOS-Flag_Language_SOS'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SOS-FLAG_LANGUAGE_SOS'] + "')\n";
  return code;
}

Blockly.Blocks['STOP-Flag_language_STOP'] = {
  init: function () {
    this.jsonInit({
      type: 'STOP-Flag_language_STOP',
      message0: '%{BKY_STOP-FLAG_LANGUAGE_STOP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['STOP-Flag_language_STOP'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(92, 55, 99, 100, 93, 55, 124, 100, 106, 104, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(94, 182, 100, 100, 93, 55, 124, 100, 106, 51, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(136, 172, 58, 100, 93, 55, 124, 100, 106, 104, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(750)',
    'MOTOsetspeed(52)',
    'MOTOmove16(94, 182, 100, 100, 93, 55, 124, 100, 106, 104, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(1500)',
    'MOTOsetspeed(34)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['STOP-Flag_language_STOP'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['STOP-FLAG_LANGUAGE_STOP'] + "')\n";
  return code;
}

Blockly.Blocks['Hail'] = {
  init: function () {
    this.jsonInit({
      type: 'Hail',
      message0: '%{BKY_HAIL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Hail'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(52)',
    'MOTOmove16(115, 180, 100, 99, 92, 59, 121, 100, 85, 20, 100, 99, 109, 144, 78, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 145, 100, 99, 92, 59, 121, 100, 100, 55, 100, 99, 109, 144, 78, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(115, 180, 100, 99, 92, 59, 121, 100, 85, 20, 100, 99, 109, 144, 78, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(100, 145, 100, 99, 92, 59, 121, 100, 100, 55, 100, 99, 109, 144, 78, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(115, 180, 100, 99, 92, 59, 121, 100, 85, 20, 100, 99, 109, 144, 78, 100)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Hail'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['HAIL'] + "')\n";
  return code;
}

Blockly.Blocks['Send_flower'] = {
  init: function () {
    this.jsonInit({
      type: 'Send_flower',
      message0: '%{BKY_SEND_FLOWER}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Send_flower'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,70,60,60,60,70,60,60,60,30,30,30,30,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 94, 139, 117, 109, 97, 120, 170, 100, 105, 144, 124, 133, 104)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(69, 35, 151, 94, 139, 117, 109, 97, 131, 170, 55, 105, 144, 124, 133, 104)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(23, 37, 150, 94, 139, 117, 109, 97, 177, 165, 50, 105, 144, 124, 133, 104)',
    'MOTOwait()',
    'MOTOsetspeed(18)',
    'MOTOmove16(20, 33, 184, 94, 139, 117, 109, 97, 189, 155, 16, 105, 144, 124, 133, 104)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(58, 15, 186, 94, 139, 117, 109, 97, 141, 190, 13, 105, 144, 124, 133, 104)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(18)',
    'MOTOmove16(60, 39, 187, 94, 139, 117, 109, 97, 142, 161, 13, 105, 144, 124, 133, 104)',
    'MOTOwait()',
    'MOTOsetspeed(38)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Send_flower'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SEND_FLOWER'] + "')\n";
  return code;
}

Blockly.Blocks['Straight_line_signal'] = {
  init: function () {
    this.jsonInit({
      type: 'Straight_line_signal',
      message0: '%{BKY_STRAIGHT_LINE_SIGNAL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Straight_line_signal'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 94, 183, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 94, 183, 100, 93, 55, 124, 100, 104, 107, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 94, 183, 100, 93, 55, 124, 100, 178, 181, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 94, 183, 100, 93, 55, 124, 100, 109, 190, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 94, 183, 100, 93, 55, 124, 100, 178, 181, 13, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(92, 94, 183, 100, 93, 55, 124, 100, 131, 162, 98, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Straight_line_signal'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['STRAIGHT_LINE_SIGNAL'] + "')\n";
  return code;
}

Blockly.Blocks['Oversee'] = {
  init: function () {
    this.jsonInit({
      type: 'Oversee',
      message0: '%{BKY_OVERSEE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Oversee'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,50,50,75,70,50,25,25,25,50,50,75,70,50)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(120, 62, 98, 91, 100, 57, 127, 101, 41, 105, 98, 108, 122, 178, 64, 120)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 93, 79, 23, 140, 80, 41, 47, 118, 115, 82, 106, 97, 98)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 91, 118, 102, 99, 90, 41, 47, 118, 107, 82, 98, 101, 107)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 85, 118, 94, 103, 102, 41, 47, 118, 108, 121, 175, 59, 123)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 91, 118, 102, 99, 90, 41, 47, 118, 107, 82, 98, 101, 107)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 93, 79, 23, 140, 80, 41, 47, 118, 115, 82, 106, 97, 98)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 91, 118, 102, 99, 90, 41, 47, 118, 107, 82, 98, 101, 107)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(30)',
    'MOTOmove16(92, 37, 96, 85, 118, 94, 103, 102, 41, 47, 118, 107, 121, 177, 60, 120)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 100, 120, 170, 100, 92, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(250)',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Oversee'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['OVERSEE'] + "')\n";
  return code;
}

Blockly.Blocks['Pull_over'] = {
  init: function () {
    this.jsonInit({
      type: 'Pull_over',
      message0: '%{BKY_PULL_OVER}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Pull_over'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(81, 30, 100, 100, 93, 57, 126, 101, 121, 190, 53, 102, 109, 145, 78, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(94, 181, 64, 100, 93, 57, 126, 101, 121, 190, 53, 102, 109, 145, 78, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(94, 181, 64, 100, 93, 57, 126, 101, 140, 190, 53, 102, 109, 145, 78, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(94, 181, 64, 100, 93, 57, 126, 101, 108, 190, 54, 102, 109, 145, 78, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(94, 181, 64, 100, 93, 57, 126, 101, 140, 190, 53, 102, 109, 145, 78, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(94, 181, 64, 100, 93, 57, 126, 101, 108, 190, 54, 102, 109, 145, 78, 101)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(48)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Pull_over'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['PULL_OVER'] + "')\n";
  return code;
}

Blockly.Blocks['Easy&Attention'] = {
  init: function () {
    this.jsonInit({
      type: 'Easy&Attention',
      message0: '%{BKY_EASY&ATTENTION}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Easy&Attention'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 169, 100, 107, 99, 163, 56, 112)',
    'MOTOwait()',
    'DelayMs(1500)',
    'MOTOsetspeed(52)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Easy&Attention'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['EASY&ATTENTION'] + "')\n";
  return code;
}

Blockly.Blocks['Stand_up'] = {
  init: function () {
    this.jsonInit({
      type: 'Stand_up',
      message0: '%{BKY_STAND_UP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Stand_up'] = function (block) {
  const code = [
    'MOTOrigid16(60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Stand_up'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['STAND_UP'] + "')\n";
  return code;
}

Blockly.Blocks['Back_Bow'] = {
  init: function () {
    this.jsonInit({
      type: 'Back_Bow',
      message0: '%{BKY_BACK_BOW}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Back_Bow'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 35, 160, 100, 93, 55, 124, 100, 120, 130, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(28, 21, 175, 100, 93, 55, 124, 100, 180, 155, 155, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(28, 21, 175, 100, 145, 55, 145, 100, 180, 155, 155, 100, 55, 145, 55, 100)',
    'MOTOwait()',
    'DelayMs(1600)',
    'MOTOsetspeed(21)',
    'MOTOmove16(28, 21, 175, 100, 93, 55, 124, 100, 120, 120, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 40, 160, 100, 93, 55, 124, 100, 120, 130, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Back_Bow'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['BACK_BOW'] + "')\n";
  return code;
}

Blockly.Blocks['Squat_up'] = {
  init: function () {
    this.jsonInit({
      type: 'Squat_up',
      message0: '%{BKY_SQUAT_UP}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Squat_up'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(42)',
    'MOTOmove16(46, 101, 100, 100, 107, 142, 48, 100, 161, 105, 102, 102, 93, 60, 149, 102)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(116, 42, 100, 100, 107, 142, 48, 100, 77, 158, 102, 102, 93, 60, 149, 102)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(46, 101, 100, 100, 116, 135, 65, 100, 161, 105, 102, 102, 82, 69, 132, 99)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(116, 42, 100, 100, 116, 135, 65, 100, 77, 158, 102, 102, 82, 69, 132, 99)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(63, 63, 100, 100, 116, 101, 104, 100, 140, 140, 102, 100, 82, 106, 97, 101)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(87, 36, 101, 100, 116, 101, 104, 100, 120, 162, 100, 100, 82, 106, 97, 101)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(80, 30, 100, 100, 93, 56, 124, 100, 120, 170, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    'DelayMs(250)',
    'MOTOsetspeed(20)',
    'MOTOmove16(80, 44, 100, 95, 93, 56, 124, 95, 120, 158, 101, 103, 107, 146, 76, 105)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Squat_up'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SQUAT_UP'] + "')\n";
  return code;
}

Blockly.Blocks['Single_leg_stand'] = {
  init: function () {
    this.jsonInit({
      type: 'Single_leg_stand',
      message0: '%{BKY_SINGLE_LEG_STAND}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Single_leg_stand'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,50,50,50,50,50)',
    'MOTOsetspeed(22)',
    'MOTOmove16(100, 100, 100, 90, 91, 48, 129, 88, 100, 100, 100, 92, 107, 146, 76, 88)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(20)',
    'MOTOmove16(100, 100, 100, 85, 115, 95, 102, 90, 100, 100, 100, 93, 102, 145, 74, 87)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(25)',
    'MOTOmove16(100, 100, 100, 90, 115, 145, 47, 85, 100, 100, 100, 103, 102, 145, 74, 88)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(25)',
    'MOTOmove16(125, 65, 100, 90, 115, 145, 47, 90, 125, 86, 100, 103, 102, 145, 74, 89)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(33)',
    'MOTOmove16(100, 100, 100, 85, 115, 95, 102, 90, 100, 100, 100, 93, 102, 145, 74, 88)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(22)',
    'MOTOmove16(100, 100, 100, 90, 91, 48, 129, 88, 100, 100, 100, 92, 107, 146, 76, 88)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Single_leg_stand'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['SINGLE_LEG_STAND'] + "')\n";
  return code;
}

Blockly.Blocks['Air_kiss1'] = {
  init: function () {
    this.jsonInit({
      type: 'Air_kiss1',
      message0: '%{BKY_AIR_KISS1}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Air_kiss1'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(24)',
    'MOTOmove16(150, 160, 28, 100, 93, 55, 124, 100, 44, 36, 159, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(6)',
    'MOTOmove16(150, 149, 32, 100, 105, 55, 130, 100, 44, 40, 159, 100, 93, 145, 72, 100)',
    'MOTOwait()',
    'DelayMs(800)',
    'MOTOsetspeed(42)',
    'MOTOmove16(101, 132, 16, 100, 93, 55, 124, 100, 91, 54, 174, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(119, 96, 13, 100, 93, 55, 124, 100, 102, 84, 174, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Air_kiss1'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['AIR_KISS1'] + "')\n";
  return code;
}

Blockly.Blocks['Hands_front_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Hands_front_hit',
      message0: '%{BKY_HANDS_FRONT_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Hands_front_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(28)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 108, 120, 170, 100, 100, 107, 145, 73, 112)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(162, 70, 64, 99, 131, 128, 87, 94, 35, 130, 137, 109, 129, 83, 150, 99)',
    'MOTOwait()',
    'MOTOsetspeed(28)',
    'MOTOmove16(162, 70, 64, 85, 127, 111, 120, 86, 35, 130, 137, 102, 139, 97, 145, 99)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(65)',
    'MOTOmove16(128, 174, 59, 99, 139, 131, 91, 102, 57, 40, 139, 118, 121, 118, 122, 120)',
    'MOTOwait()',
    'DelayMs(800)',
    'MOTOsetspeed(35)',
    'MOTOmove16(128, 174, 59, 99, 139, 131, 91, 112, 57, 40, 139, 103, 80, 71, 119, 118)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(75, 42, 88, 99, 98, 140, 51, 101, 132, 153, 96, 103, 101, 57, 152, 98)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Hands_front_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['HANDS_FRONT_HIT'] + "')\n";
  return code;
}

Blockly.Blocks['Right_lower_shovel'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_lower_shovel',
      message0: '%{BKY_RIGHT_LOWER_SHOVEL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_lower_shovel'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 31, 100, 100, 94, 56, 124, 100, 121, 171, 100, 100, 107, 146, 76, 101)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 40, 100, 108, 93, 55, 123, 105, 120, 160, 100, 114, 109, 152, 71, 115)',
    'MOTOwait()',
    'MOTOsetspeed(90)',
    'MOTOmove16(80, 40, 100, 108, 93, 55, 123, 110, 121, 162, 51, 114, 109, 152, 71, 115)',
    'MOTOwait()',
    'MOTOsetspeed(90)',
    'MOTOmove16(56, 89, 97, 80, 115, 140, 60, 90, 151, 180, 55, 128, 125, 176, 62, 134)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(79, 29, 100, 100, 94, 56, 124, 98, 121, 162, 51, 100, 107, 146, 76, 102)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_lower_shovel'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_LOWER_SHOVEL'] + "')\n";
  return code;
}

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

Blockly.Blocks['Right_front_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_front_hit',
      message0: '%{BKY_RIGHT_FRONT_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_front_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(45)',
    'MOTOmove16(80, 40, 50, 108, 93, 54, 124, 108, 180, 120, 15, 110, 109, 152, 71, 112)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 40, 50, 102, 93, 54, 124, 112, 180, 120, 15, 114, 105, 140, 80, 115)',
    'MOTOwait()',
    'MOTOsetspeed(60)',
    'MOTOmove16(80, 40, 50, 86, 69, 64, 90, 87, 120, 170, 11, 105, 74, 105, 84, 105)',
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

Blockly.JavaScript['Right_front_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_FRONT_HIT'] + "')\n";
  return code;
}

Blockly.Blocks['Right_back_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_back_hit',
      message0: '%{BKY_RIGHT_BACK_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_back_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(68)',
    'MOTOmove16(80, 40, 115, 95, 113, 55, 144, 95, 120, 160, 185, 105, 127, 145, 96, 105)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_back_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_BACK_HIT'] + "')\n";
  return code;
}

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

Blockly.Blocks['Left_lower_shovel'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_lower_shovel',
      message0: '%{BKY_LEFT_LOWER_SHOVEL}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_lower_shovel'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(14)',
    'MOTOmove16(80, 40, 100, 85, 91, 48, 129, 85, 120, 160, 100, 95, 107, 145, 77, 95)',
    'MOTOwait()',
    'MOTOsetspeed(90)',
    'MOTOmove16(79, 38, 149, 86, 91, 48, 129, 85, 120, 160, 100, 92, 107, 145, 77, 90)',
    'MOTOwait()',
    'MOTOsetspeed(90)',
    'MOTOmove16(39, 30, 145, 92, 75, 24, 138, 56, 144, 111, 103, 120, 85, 65, 140, 110)',
    'MOTOwait()',
    'DelayMs(500)',
    'MOTOsetspeed(35)',
    'MOTOmove16(79, 38, 149, 100, 94, 56, 124, 98, 121, 171, 100, 100, 107, 146, 76, 102)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_lower_shovel'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_LOWER_SHOVEL'] + "')\n";
  return code;
}

Blockly.Blocks['Left_flank_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_flank_hit',
      message0: '%{BKY_LEFT_FLANK_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_flank_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(68)',
    'MOTOmove16(136, 48, 100, 69, 106, 93, 97, 63, 110, 140, 100, 115, 92, 69, 135, 110)',
    'MOTOwait()',
    'DelayMs(150)',
    'MOTOsetspeed(55)',
    'MOTOmove16(136, 48, 100, 92, 119, 94, 104, 89, 110, 140, 100, 126, 90, 123, 90, 123)',
    'MOTOwait()',
    'MOTOsetspeed(55)',
    'MOTOmove16(86, 105, 103, 108, 128, 135, 74, 98, 110, 141, 99, 143, 107, 131, 91, 139)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_flank_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_FLANK_HIT'] + "')\n";
  return code;
}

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

Blockly.Blocks['Left_back_hit'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_back_hit',
      message0: '%{BKY_LEFT_BACK_HIT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_back_hit'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(68)',
    'MOTOmove16(80, 40, 15, 95, 73, 55, 104, 95, 120, 160, 85, 105, 87, 145, 56, 105)',
    'MOTOwait()',
    'DelayMs(1000)',
    'MOTOsetspeed(42)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_back_hit'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_BACK_HIT'] + "')\n";
  return code;
}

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

Blockly.Blocks['Continuous_punches'] = {
  init: function () {
    this.jsonInit({
      type: 'Continuous_punches',
      message0: '%{BKY_CONTINUOUS_PUNCHES}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#377DFD',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Continuous_punches'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,60,60,60,60,60,25,25,25,60,60,60,60,60)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(26)',
    'MOTOmove16(10, 131, 186, 91, 115, 113, 98, 94, 190, 62, 15, 108, 158, 146, 123, 112)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(79, 10, 180, 91, 115, 114, 98, 94, 190, 61, 15, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(10, 131, 186, 91, 115, 114, 98, 94, 135, 190, 21, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(79, 10, 180, 91, 115, 114, 98, 94, 190, 62, 15, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(10, 131, 186, 91, 115, 114, 98, 94, 143, 190, 23, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(79, 10, 180, 91, 115, 114, 98, 94, 190, 61, 15, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(10, 131, 186, 91, 115, 114, 98, 94, 135, 190, 21, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(79, 10, 180, 91, 115, 114, 98, 94, 190, 62, 15, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(10, 131, 186, 91, 115, 114, 98, 94, 143, 190, 23, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(79, 10, 180, 91, 115, 114, 98, 94, 190, 61, 15, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(10, 131, 186, 91, 115, 114, 98, 94, 135, 190, 21, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(79, 10, 180, 91, 115, 114, 98, 94, 190, 62, 15, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(70)',
    'MOTOmove16(10, 131, 186, 91, 115, 114, 98, 94, 143, 190, 23, 109, 158, 146, 112, 114)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(10, 131, 186, 91, 115, 113, 98, 94, 190, 62, 15, 108, 158, 146, 123, 112)',
    'MOTOwait()',
    'MOTOsetspeed(22)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Continuous_punches'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['CONTINUOUS_PUNCHES'] + "')\n";
  return code;
}

Blockly.Blocks['Right_flank_kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Right_flank_kick',
      message0: '%{BKY_RIGHT_FLANK_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#7148F5',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Right_flank_kick'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 30, 100, 103, 93, 55, 124, 103, 120, 170, 100, 103, 107, 145, 76, 103)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 40, 100, 105, 93, 54, 124, 105, 120, 160, 100, 110, 109, 152, 71, 112)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 40, 100, 105, 93, 54, 124, 110, 120, 160, 100, 110, 109, 152, 71, 112)',
    'MOTOwait()',
    'MOTOsetspeed(65)',
    'MOTOmove16(80, 60, 100, 105, 93, 55, 124, 114, 120, 140, 100, 140, 95, 115, 95, 120)',
    'MOTOwait()',
    'DelayMs(50)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 35, 100, 104, 93, 54, 124, 100, 120, 165, 100, 110, 109, 152, 71, 112)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 98, 120, 170, 100, 100, 107, 145, 76, 102)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Right_flank_kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['RIGHT_FLANK_KICK'] + "')\n";
  return code;
}

Blockly.Blocks['Left_flank_kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_flank_kick',
      message0: '%{BKY_LEFT_FLANK_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#7148F5',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_flank_kick'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 30, 100, 97, 93, 55, 124, 97, 120, 170, 100, 97, 107, 145, 76, 97)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 40, 100, 90, 91, 48, 129, 88, 120, 160, 100, 95, 107, 146, 76, 95)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 40, 100, 90, 91, 48, 129, 88, 120, 160, 100, 95, 107, 146, 76, 90)',
    'MOTOwait()',
    'MOTOsetspeed(65)',
    'MOTOmove16(80, 60, 100, 60, 105, 85, 105, 80, 120, 140, 100, 95, 107, 145, 76, 86)',
    'MOTOwait()',
    'DelayMs(50)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 35, 100, 90, 93, 55, 124, 88, 120, 165, 100, 96, 107, 146, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 95, 120, 170, 100, 100, 107, 145, 76, 105)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_flank_kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_FLANK_KICK'] + "')\n";
  return code;
}

Blockly.Blocks['Left_foot_shot'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_foot_shot',
      message0: '%{BKY_LEFT_FOOT_SHOT}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#7148F5',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_foot_shot'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(8)',
    'MOTOmove16(80, 40, 100, 86, 91, 48, 129, 85, 120, 160, 100, 92, 107, 145, 77, 86)',
    'MOTOwait()',
    'MOTOsetspeed(34)',
    'MOTOmove16(80, 40, 100, 86, 142, 112, 104, 83, 120, 160, 100, 95, 87, 145, 70, 85)',
    'MOTOwait()',
    'MOTOsetspeed(34)',
    'MOTOmove16(65, 35, 165, 77, 61, 116, 78, 96, 110, 163, 162, 93, 87, 132, 85, 85)',
    'MOTOwait()',
    'MOTOsetspeed(90)',
    'MOTOmove16(81, 45, 101, 77, 102, 95, 81, 88, 121, 161, 100, 95, 87, 140, 76, 85)',
    'MOTOwait()',
    'MOTOsetspeed(110)',
    'MOTOmove16(80, 40, 50, 77, 150, 47, 171, 96, 129, 177, 34, 95, 101, 139, 75, 85)',
    'MOTOwait()',
    'DelayMs(400)',
    'MOTOsetspeed(25)',
    'MOTOmove16(80, 40, 100, 77, 130, 78, 131, 83, 120, 160, 100, 95, 108, 144, 78, 87)',
    'MOTOwait()',
    'MOTOsetspeed(25)',
    'MOTOmove16(80, 40, 100, 77, 110, 81, 114, 80, 120, 160, 100, 95, 105, 145, 77, 87)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 40, 100, 87, 94, 76, 109, 82, 120, 160, 100, 93, 107, 145, 77, 90)',
    'MOTOwait()',
    'MOTOsetspeed(8)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_foot_shot'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_FOOT_SHOT'] + "')\n";
  return code;
}

Blockly.Blocks['Kick'] = {
  init: function () {
    this.jsonInit({
      type: 'Kick',
      message0: '%{BKY_KICK}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#7148F5',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Kick'] = function (block) {
  const code = [
    'MOTOrigid16(65,65,65,70,70,70,70,70,65,65,65,50,50,50,50,50)',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 97, 93, 55, 124, 95, 120, 170, 100, 103, 107, 145, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 105, 120, 170, 100, 105, 117, 163, 68, 125)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 105, 93, 55, 124, 110, 120, 170, 100, 110, 117, 163, 68, 115)',
    'MOTOwait()',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 105, 93, 55, 124, 110, 120, 170, 100, 110, 117, 163, 68, 115)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 97, 85, 50, 125, 110, 122, 150, 101, 119, 70, 60, 118, 103)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 97, 93, 56, 125, 110, 122, 150, 101, 117, 46, 72, 107, 104)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 97, 93, 56, 125, 110, 122, 150, 101, 119, 42, 109, 11, 114)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 97, 100, 56, 125, 110, 123, 150, 101, 118, 93, 101, 32, 105)',
    'MOTOwait()',
    'DelayMs(100)',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 97, 103, 56, 125, 110, 123, 150, 101, 119, 92, 94, 107, 124)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 100, 98, 56, 125, 110, 123, 150, 101, 119, 94, 131, 75, 126)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 100, 98, 56, 125, 110, 123, 150, 101, 109, 107, 145, 76, 126)',
    'MOTOwait()',
    'MOTOsetspeed(15)',
    'MOTOmove16(80, 50, 101, 100, 93, 54, 124, 95, 123, 150, 101, 100, 107, 146, 76, 105)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(12)',
    'MOTOmove16(80, 30, 100, 105, 93, 54, 124, 100, 120, 170, 100, 95, 107, 146, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Kick'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['KICK'] + "')\n";
  return code;
}

Blockly.Blocks['aelos_if'] = {
  init: function() {
    this.jsonInit({
      "type": "aelos_if",
      "message0": "%{BKY_AELOS_IF} %1 %{BKY_AELOS_DO} %2",
      "args0": [
        {
          "type": "input_value",
          "name": "condition",
          "check": "Boolean"
        },
        {
          "type": "input_statement",
          "name": "do"
        }
      ],
      "previousStatement": null,
      "nextStatement": null,
      "colour": '#86C113',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['aelos_if'] = function (block) {
  const condition = Blockly.Lua.valueToCode(block, 'condition', Blockly.Lua.ORDER_NONE) || 'false';
  const do_code = Blockly.Lua.statementToCode(block, 'do');

  const code = `if ${condition} then \n${do_code}\nHKEY()\nend\n`;
  return code;
}

Blockly.JavaScript['aelos_if'] = function (block) {
  const condition =
    Blockly.JavaScript.valueToCode(block, 'condition', Blockly.JavaScript.ORDER_NONE) || 'false';
  const do_code = Blockly.JavaScript.statementToCode(block, 'do');
  const code = 'if (' + condition + ') {\n' + do_code + '}';
  return code + '\n';
}

Blockly.Blocks['music'] = {
  init: function () {
    this.jsonInit({
      type: 'music',
      message0: '%{BKY_AELOS_MUSIC} %1',
      args0: [
        {
          type: 'field_input',
          name: 'music_name',
          text: '%{BKY_DEFAULT_MUSIC_INPUT}',
          spellcheck: false,
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: Blockly.Msg.ControlHUE,
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['music'] = undefined

Blockly.JavaScript['music'] = function (block) {
  const music_name = block.getFieldValue('music_name');
  return music_name && music_name !== Blockly.Msg['DEFAULT_MUSIC_INPUT']
    ? `await robotVoice('${music_name}')\n`
    : '';
}

Blockly.Blocks['control_led'] = {
  init: function () {
    this.jsonInit({
      type: 'control_led',
      message0: '%1 %{BKY_LED} %2',
      args0: [
        {
          type: 'field_dropdown',
          name: 'action',
          options: [
            ['%{BKY_OPEN}', 'open'],
            ['%{BKY_CLOSE}', 'close'],
          ],
        },
        {
          type: 'field_dropdown',
          name: 'sn',
          options: () => getSensorOptions(sensorsType.led),
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: Blockly.Msg.ControlHUE,
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['control_led'] = undefined

Blockly.JavaScript['control_led'] = function (block) {
  const action = block.getFieldValue('action');
  const sn = block.getFieldValue('sn');
  return generateControlBlocklyCode({
    fnName: `${action}LED`,
    sn,
    newLineCharacter: '\n',
  });
}

Blockly.Blocks['music_stop_control'] = {
  init: function () {
    this.jsonInit({
      type: 'music_stop_control',
      message0: '%{BKY_AELOS_MUSIC_STOP_CONTROL}',
      previousStatement: null,
      nextStatement: null,
      colour: Blockly.Msg.ControlHUE,
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['music_stop_control'] = undefined

Blockly.JavaScript['music_stop_control'] = function (block) {
  return `await robotStopVoice()\n`;
}

Blockly.Blocks['Left_side_move'] = {
  init: function () {
    this.jsonInit({
      type: 'Left_side_move',
      message0: '%{BKY_LEFT_SIDE_MOVE}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Left_side_move'] = function (block) {
  const code = [
    'MOTOrigid16(25,25,25,30,30,60,30,60,25,25,25,60,60,60,60,60)',
    'MOTOrigid16(25,25,25,70,70,70,70,70,25,25,25,70,70,70,70,70)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 90, 93, 55, 124, 95, 120, 170, 100, 100, 107, 145, 76, 105)',
    'MOTOwait()',
    'MOTOsetspeed(40)',
    'MOTOmove16(10, 87, 100, 92, 93, 55, 124, 94, 105, 20, 100, 108, 107, 145, 76, 106)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(40)',
    'MOTOmove16(10, 87, 100, 77, 120, 105, 94, 94, 105, 20, 100, 93, 107, 145, 76, 117)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(47)',
    'MOTOmove16(10, 87, 100, 92, 93, 55, 124, 92, 105, 20, 100, 108, 107, 145, 76, 108)',
    'MOTOwait()',
    'DelayMs(200)',
    'MOTOsetspeed(40)',
    'MOTOmove16(10, 87, 100, 77, 120, 105, 94, 94, 65, 40, 100, 93, 107, 145, 76, 116)',
    'MOTOwait()',
    'DelayMs(300)',
    'MOTOsetspeed(47)',
    'MOTOmove16(10, 87, 100, 92, 93, 55, 124, 92, 65, 40, 100, 108, 107, 145, 76, 108)',
    'MOTOwait()',
    'MOTOsetspeed(35)',
    'MOTOmove16(80, 30, 100, 108, 93, 55, 124, 95, 120, 170, 100, 92, 107, 145, 76, 105)',
    'MOTOwait()',
    'DelayMs(250)',
    '',
  ];
  return code.join('\n');
}

Blockly.JavaScript['Left_side_move'] = function (block) {
  const code = "await robotAction('" + Blockly.Msg['LEFT_SIDE_MOVE'] + "')\n";
  return code;
}

