var intCompatibility = ['int', 'Number'];
var floatCompatibility = ['int', 'float', 'Number'];
var stringCompatibility = ['String'];
var booleanCompatibility = ['Boolean'];

profile.default = profile['arduino_uno'][0];

mediaFolder = '../blocklyduino/media/';
servoMediaFolder = '../blocklyduino/blocks/servo/';

var Code = {};

function levelResolveVarName(workspace, fieldValue) {
    var variable = Blockly.Variables.getVariable(workspace, fieldValue);
    if (variable) {
        return variable.name;
    }
    var allVars = workspace.getAllVariables();
    for (var i = 0; i < allVars.length; i++) {
        if (allVars[i].name === fieldValue) {
            return allVars[i].name;
        }
    }
    return String(fieldValue);
}

Blockly.Arduino['variables_set'] = function (block) {
    var argument0 = Blockly.Arduino.valueToCode(block, 'VALUE', Blockly.Arduino.ORDER_ASSIGNMENT) || '0';
    var varName = levelResolveVarName(block.workspace, block.getFieldValue('VAR'));
    return varName + ' = ' + argument0 + ';\n';
};

Blockly.Arduino['variables_get'] = function (block) {
    var code = levelResolveVarName(block.workspace, block.getFieldValue('VAR'));
    return [code, Blockly.Arduino.ORDER_ATOMIC];
};

var originalArduinoInit = Blockly.Arduino.init;
Blockly.Arduino.init = function (workspace) {
    originalArduinoInit(workspace);
    var untypedVars = workspace.getVariablesOfType('');
    if (untypedVars.length) {
        var names = [];
        for (var i = 0; i < untypedVars.length; i++) {
            names.push(untypedVars[i].name);
        }
        Blockly.Arduino.definitions_['variables'] += 'int ' + names.join(', ') + ';\n';
    }
};

function ioCategory(blocks) {
    return {
        kind: 'category',
        name: 'Input/Output',
        colour: '#4a6da7',
        contents: blocks.map(function (type) {
            return { kind: 'block', type: type };
        })
    };
}

function mathCategory() {
    return {
        kind: 'category',
        name: 'Math',
        categorystyle: 'math_category',
        contents: [{
            kind: 'block',
            blockxml: "<block type='math_number'><field name='NUM'>123</field></block>"
        }]
    };
}

function logicCategory() {
    return {
        kind: 'category',
        name: 'Logic',
        categorystyle: 'logic_category',
        contents: [
            { kind: 'block', type: 'controls_if' },
            { kind: 'block', type: 'logic_compare' }
        ]
    };
}

function variablesCategory() {
    return {
        kind: 'category',
        name: 'Variables',
        categorystyle: 'variable_category',
        contents: [
            { kind: 'block', type: 'variables_set' },
            { kind: 'block', type: 'variables_get' }
        ]
    };
}

function servoCategory() {
    return {
        kind: 'category',
        name: 'Servo',
        colour: '#5b80a5',
        contents: [
            { kind: 'block', type: 'servo_move' },
            { kind: 'block', type: 'servo_read_degrees' }
        ]
    };
}

var levelToolbox = {
    '1': {
        kind: 'categoryToolbox',
        contents: [
            ioCategory(['board_base_inout_digital_write'])
        ]
    },
    '2': {
        kind: 'categoryToolbox',
        contents: [
            logicCategory(),
            ioCategory([
                'board_base_inout_analog_read',
                'board_base_inout_digital_write',
                'board_base_inout_highlow'
            ]),
            mathCategory(),
            variablesCategory()
        ]
    },
    '3': {
        kind: 'categoryToolbox',
        contents: [
            logicCategory(),
            ioCategory([
                'board_base_inout_digital_read',
                'board_base_inout_digital_write',
                'board_base_inout_highlow'
            ]),
            servoCategory(),
            mathCategory(),
            variablesCategory()
        ]
    },
    '4': {
        kind: 'categoryToolbox',
        contents: [
            logicCategory(),
            ioCategory([
                'board_base_inout_digital_read',
                'board_base_inout_analog_read',
                'board_base_inout_digital_write',
                'board_base_inout_highlow'
            ]),
            mathCategory(),
            variablesCategory()
        ]
    }
};

var levelXML = {
    '1': '<xml xmlns="http://www.w3.org/1999/xhtml"></xml>',
    '2': '<xml xmlns="http://www.w3.org/1999/xhtml">' +
        '<block type="variables_set" id="15" x="488" y="63">' +
        '<field name="VAR">sensor_value</field>' +
        '</block>' +
        '<block type="variables_set" id="5" x="238" y="88">' +
        '<field name="VAR">temp</field>' +
        '<value name="VALUE">' +
        '<block type="math_number" id="36">' +
        '<field name="NUM">30</field>' +
        '</block>' +
        '</value>' +
        '</block>' +
        '<block type="variables_get" id="22" x="538" y="112">' +
        '<field name="VAR">sensor_value</field>' +
        '</block>' +
        '<block type="variables_get" id="10" x="287" y="137">' +
        '<field name="VAR">temp</field>' +
        '</block>' +
        '</xml>',
    '3': '<xml xmlns="http://www.w3.org/1999/xhtml">' +
        '<block type="variables_set" id="21" x="288" y="88">' +
        '<field name="VAR">pir_value</field>' +
        '</block>' +
        '<block type="variables_get" id="26" x="343" y="129">' +
        '<field name="VAR">pir_value</field>' +
        '</block>' +
        '</xml>',
    '4': '<xml xmlns="http://www.w3.org/1999/xhtml">' +
        '<block type="variables_set" id="14" x="238" y="37">' +
        '<field name="VAR">pir_value</field>' +
        '</block>' +
        '<block type="variables_get" id="21" x="163" y="87">' +
        '<field name="VAR">light</field>' +
        '</block>' +
        '<block type="variables_get" id="28" x="388" y="87">' +
        '<field name="VAR">pir_value</field>' +
        '</block>' +
        '<block type="variables_set" id="9" x="263" y="138">' +
        '<field name="VAR">light</field>' +
        '</block>' +
        '</xml>'
};

var levelDocumentation = {
    '1': [
        {
            category: 'Input/Output',
            items: [
                {
                    title: 'Digital Write',
                    description: 'Use the Digital Write block to send a HIGH (ON) or LOW (OFF) signal to a digital pin.',
                    codeSnippet: 'digitalWrite(pin, state);'
                }
            ]
        }
    ],
    '2': [
        {
            category: 'Logic',
            items: [
                {
                    title: 'If-Else Block',
                    description: "The 'if-else' block allows your program to make decisions. Code inside 'if' runs if the condition is true, otherwise code inside 'else' runs.",
                    codeSnippet: 'if (condition) {\n  // do something\n} else {\n  // do something else\n}'
                },
                {
                    title: 'Comparison Operators',
                    description: 'Compare two values using operators like equals (=), not equals (!=), less than (<), greater than (>), etc. This block returns a boolean (true/false) value.',
                    codeSnippet: 'value1 == value2'
                }
            ]
        },
        {
            category: 'Input/Output',
            items: [
                {
                    title: 'Analog Read',
                    description: 'Reads the analog value from a specified analog pin. This returns a number between 0 and 1023.',
                    codeSnippet: 'analogRead(pin);'
                },
                {
                    title: 'Digital Write (Review)',
                    description: 'Control digital pins with HIGH/LOW signals, useful for LEDs.',
                    codeSnippet: 'digitalWrite(pin, state);'
                },
                {
                    title: 'In/Out High/Low',
                    description: 'Represents the HIGH (5V) or LOW (0V) states for digital pins, typically used with Digital Read/Write blocks.',
                    codeSnippet: 'HIGH / LOW'
                }
            ]
        },
        {
            category: 'Math',
            items: [
                {
                    title: 'Number',
                    description: 'Represents a numerical value that can be used in calculations or comparisons.',
                    codeSnippet: '123'
                }
            ]
        }
    ],
    '3': [
        {
            category: 'Logic',
            items: [
                {
                    title: 'If-Else Block',
                    description: "The 'if-else' block allows your program to make decisions. Code inside 'if' runs if the condition is true, otherwise code inside 'else' runs.",
                    codeSnippet: 'if (condition) {\n  // do something\n} else {\n  // do something else\n}'
                },
                {
                    title: 'Comparison Operators',
                    description: 'Compare two values using operators like equals (=), not equals (!=), less than (<), greater than (>), etc. This block returns a boolean (true/false) value.',
                    codeSnippet: 'item1 == item2'
                }
            ]
        },
        {
            category: 'Input/Output',
            items: [
                {
                    title: 'Digital Read',
                    description: 'Reads the state of a digital pin, returning HIGH or LOW.',
                    codeSnippet: 'digitalRead(pin);'
                },
                {
                    title: 'Digital Write',
                    description: 'Sets the state of a digital pin to HIGH or LOW.',
                    codeSnippet: 'digitalWrite(pin, state);'
                },
                {
                    title: 'In/Out High/Low',
                    description: 'Represents the HIGH (5V) or LOW (0V) states for digital pins.',
                    codeSnippet: 'HIGH / LOW'
                }
            ]
        },
        {
            category: 'Servo',
            items: [
                {
                    title: 'Servo Move',
                    description: 'Controls a servo motor to a specific angle (0-180 degrees).',
                    codeSnippet: 'servo.write(angle);'
                },
                {
                    title: 'Servo Read Degrees',
                    description: 'Reads the current angle of a servo motor.',
                    codeSnippet: 'servo.read();'
                }
            ]
        },
        {
            category: 'Math',
            items: [
                {
                    title: 'Number',
                    description: 'Represents a numerical value that can be used in calculations or comparisons.',
                    codeSnippet: '123'
                }
            ]
        }
    ],
    '4': [
        {
            category: 'Logic',
            items: [
                {
                    title: 'If-Else Block',
                    description: "The 'if-else' block allows your program to make decisions. Code inside 'if' runs if the condition is true, otherwise code inside 'else' runs.",
                    codeSnippet: 'if (condition) {\n  // do something\n} else {\n  // do something else\n}'
                },
                {
                    title: 'Comparison Operators',
                    description: 'Compare two values using operators like equals (=), not equals (!=), less than (<), greater than (>), etc. This block returns a boolean (true/false) value.',
                    codeSnippet: 'item1 == item2'
                }
            ]
        },
        {
            category: 'Input/Output',
            items: [
                {
                    title: 'Digital Read',
                    description: 'Reads the state of a digital pin, returning HIGH or LOW.',
                    codeSnippet: 'digitalRead(pin);'
                },
                {
                    title: 'Analog Read',
                    description: 'Reads the analog value from a specified analog pin (0-1023).',
                    codeSnippet: 'analogRead(pin);'
                },
                {
                    title: 'Digital Write',
                    description: 'Sets the state of a digital pin to HIGH or LOW.',
                    codeSnippet: 'digitalWrite(pin, state);'
                },
                {
                    title: 'In/Out High/Low',
                    description: 'Represents the HIGH (5V) or LOW (0V) states for digital pins.',
                    codeSnippet: 'HIGH / LOW'
                }
            ]
        },
        {
            category: 'Math',
            items: [
                {
                    title: 'Number',
                    description: 'Represents a numerical value.',
                    codeSnippet: '123'
                }
            ]
        }
    ]
};

var levelHints = {
    '1': [
        'Use DigitalWrite to set port 13 to HIGH to turn on the LED.'
    ],
    '2': [
        'Use AnalogRead to read a value from the temperature sensor on port A0 and store this value in the variable sensor_value.',
        'Use the if-else block to compare sensor_value and temp.',
        'If sensor_value is greater than temp, send a signal to digital port number 9.',
        'Else, send a stop signal to the same port.'
    ],
    '3': [
        'Use DigitalRead to read the motion sensor status from port 2 and store this value in the variable pir_value.',
        'Use if-else to check whether the pir_value is HIGH.',
        'If there is movement, move the servo (PIN 6) to 90 degrees.',
        'If there is no movement, reset the servo to 0 degrees.',
        'At the end, send a HIGH signal to digital port number 12.'
    ],
    '4': [
        'Read the light from A0 using AnalogRead and store it in the variable light.',
        'Read the movement from D2 using DigitalRead and store it in pir_value.',
        'Check: If the lighting is low (LOW):',
        'Check the movement status:',
        'If HIGH: Set ports 6, 9, and 12 to HIGH.',
        'If LOW: Set them to LOW.',
        'If the lighting is not low, stop all ports (LOW).',
        'Use two blocks of if-else condition, one for the light and inside it one for the motion sensor.'
    ]
};
