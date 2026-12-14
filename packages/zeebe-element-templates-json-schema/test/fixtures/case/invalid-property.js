export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Case',
  'id': 'io.camunda.examples.Case.InvalidProperty',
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
        'property': 'caseForm'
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
    'dataPath': '/properties/0/binding/property',
    'schemaPath': '#/allOf/1/items/properties/binding/allOf/20/then/properties/property/const',
    'params': {
      'allowedValue': 'title'
    },
    'message': 'should be equal to constant'
  },
  {
    'keyword': 'if',
    'dataPath': '/properties/0/binding',
    'schemaPath': '#/allOf/1/items/properties/binding/allOf/20/if',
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
