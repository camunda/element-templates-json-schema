export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Stage',
  'id': 'io.camunda.examples.Stage.InvalidInputType',
  'version': 1,
  'appliesTo': [
    'bpmn:SubProcess'
  ],
  'elementType': {
    'value': 'bpmn:SubProcess'
  },
  'properties': [
    {
      'type': 'String',
      'value': true,
      'binding': {
        'type': 'zeebe:stage',
        'property': 'alternative'
      }
    }
  ]
};

export const errors = [
  {
    'keyword': 'enum',
    'dataPath': '/properties/0/type',
    'schemaPath': '#/allOf/1/items/allOf/38/then/properties/type/enum',
    'params': {
      'allowedValues': [
        'Hidden',
        'Boolean'
      ]
    },
    'message': 'should be equal to one of the allowed values'
  },
  {
    'keyword': 'if',
    'dataPath': '/properties/0',
    'schemaPath': '#/allOf/1/items/allOf/38/if',
    'params': {
      'failingKeyword': 'then'
    },
    'message': 'should match "then" schema'
  },
  {
    'keyword': 'type',
    'dataPath': '',
    'schemaPath': '#/oneOf/1/type',
    'params': {
      'type': 'array'
    },
    'message': 'should be array'
  },
  {
    'keyword': 'oneOf',
    'dataPath': '',
    'schemaPath': '#/oneOf',
    'params': {
      'passingSchemas': null
    },
    'message': 'should match exactly one schema in oneOf'
  }
];
