export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Case',
  'id': 'io.camunda.examples.Case.InvalidFeel',
  'version': 1,
  'appliesTo': [
    'bpmn:Process'
  ],
  'elementType': {
    'value': 'bpmn:Process'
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
      },
      'feel': 'required'
    }
  ]
};

export const errors = [
  {
    'keyword': 'not',
    'dataPath': '/properties/0',
    'schemaPath': '#/allOf/1/items/allOf/37/then/not',
    'params': {},
    'message': 'should NOT be valid'
  },
  {
    'keyword': 'if',
    'dataPath': '/properties/0',
    'schemaPath': '#/allOf/1/items/allOf/37/if',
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
