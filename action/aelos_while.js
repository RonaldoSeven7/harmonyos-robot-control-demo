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

