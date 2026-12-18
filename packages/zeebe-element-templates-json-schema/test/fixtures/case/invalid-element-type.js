export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Case',
  'id': 'io.camunda.examples.Case.InvalidElementType',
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
      'label': 'Case title variable',
      'binding': {
        'type': 'zeebe:case',
        'property': 'title'
      },
      'constraints': {
        'notEmpty': true
      }
    }
  ]
};

export const errors = [
  {
    'keyword': 'const',
    'dataPath': '/elementType/value',
    'schemaPath': '#/allOf/1/allOf/16/allOf/0/then/anyOf/0/properties/elementType/properties/value/const',
    'params': {
      'allowedValue': 'bpmn:Process'
    },
    'message': 'should be equal to constant'
  },
  {
    'keyword': 'const',
    'dataPath': '/appliesTo',
    'schemaPath': '#/allOf/1/allOf/16/allOf/0/then/anyOf/1/properties/appliesTo/const',
    'params': {
      'allowedValue': [
        'bpmn:Process'
      ]
    },
    'message': 'should be equal to constant'
  },
  {
    'keyword': 'anyOf',
    'dataPath': '',
    'schemaPath': '#/allOf/1/allOf/16/allOf/0/then/anyOf',
    'params': {},
    'message': 'should match some schema in anyOf'
  },
  {
    'keyword': 'if',
    'dataPath': '',
    'schemaPath': '#/allOf/1/allOf/16/allOf/0/if',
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
