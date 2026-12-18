export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Stage',
  'id': 'io.camunda.examples.Stage.InvalidProperty',
  'version': 1,
  'appliesTo': [
    'bpmn:SubProcess'
  ],
  'elementType': {
    'value': 'bpmn:SubProcess'
  },
  'properties': [
    {
      'type': 'Hidden',
      'value': true,
      'binding': {
        'type': 'zeebe:stage',
        'property': 'name'
      }
    }
  ]
};

export const errors = [
  {
    'keyword': 'const',
    'dataPath': '/properties/0/binding/property',
    'schemaPath': '#/allOf/1/items/properties/binding/allOf/21/then/properties/property/const',
    'params': {
      'allowedValue': 'alternative'
    },
    'message': 'should be equal to constant'
  },
  {
    'keyword': 'if',
    'dataPath': '/properties/0/binding',
    'schemaPath': '#/allOf/1/items/properties/binding/allOf/21/if',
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
