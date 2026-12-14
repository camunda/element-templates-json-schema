export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Stage',
  'id': 'io.camunda.examples.Stage.InvalidFeel',
  'version': 1,
  'appliesTo': [
    'bpmn:SubProcess'
  ],
  'elementType': {
    'value': 'bpmn:SubProcess'
  },
  'properties': [
    {
      'type': 'Boolean',
      'value': false,
      'binding': {
        'type': 'zeebe:stage',
        'property': 'alternative'
      },
      'feel': 'required'
    }
  ]
};

export const errors = [
  {
    'keyword': 'type',
    'dataPath': '/properties/0/value',
    'schemaPath': '#/allOf/1/items/allOf/9/then/properties/value/oneOf/0/type',
    'params': {
      'type': 'string'
    },
    'message': 'should be string'
  },
  {
    'keyword': 'type',
    'dataPath': '/properties/0/value',
    'schemaPath': '#/allOf/1/items/allOf/9/then/properties/value/oneOf/1/type',
    'params': {
      'type': 'string'
    },
    'message': 'should be string'
  },
  {
    'keyword': 'not',
    'dataPath': '/properties/0/value',
    'schemaPath': '#/allOf/1/items/allOf/9/then/properties/value/oneOf/1/not',
    'params': {},
    'message': 'should NOT be valid'
  },
  {
    'keyword': 'oneOf',
    'dataPath': '/properties/0/value',
    'schemaPath': '#/allOf/1/items/allOf/9/then/properties/value/oneOf',
    'params': {
      'passingSchemas': null
    },
    'message': 'should match exactly one schema in oneOf'
  },
  {
    'keyword': 'if',
    'dataPath': '/properties/0',
    'schemaPath': '#/allOf/1/items/allOf/9/if',
    'params': {
      'failingKeyword': 'then'
    },
    'message': 'should match "then" schema'
  },
  {
    'keyword': 'not',
    'dataPath': '/properties/0',
    'schemaPath': '#/allOf/1/items/allOf/38/then/not',
    'params': {},
    'message': 'should NOT be valid'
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
