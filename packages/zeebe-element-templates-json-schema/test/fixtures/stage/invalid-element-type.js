export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Stage',
  'id': 'io.camunda.examples.Stage.InvalidElementType',
  'version': 1,
  'appliesTo': [
    'bpmn:Task'
  ],
  'elementType': {
    'value': 'bpmn:Task'
  },
  'properties': [
    {
      'type': 'Hidden',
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
    'dataPath': '/elementType/value',
    'schemaPath': '#/allOf/1/allOf/17/allOf/0/then/anyOf/0/properties/elementType/properties/value/enum',
    'params': {
      'allowedValues': [
        'bpmn:SubProcess',
        'bpmn:AdHocSubProcess'
      ]
    },
    'message': 'should be equal to one of the allowed values'
  },
  {
    'keyword': 'enum',
    'dataPath': '/appliesTo/0',
    'schemaPath': '#/allOf/1/allOf/17/allOf/0/then/anyOf/1/properties/appliesTo/items/enum',
    'params': {
      'allowedValues': [
        'bpmn:SubProcess',
        'bpmn:AdHocSubProcess'
      ]
    },
    'message': 'should be equal to one of the allowed values'
  },
  {
    'keyword': 'anyOf',
    'dataPath': '',
    'schemaPath': '#/allOf/1/allOf/17/allOf/0/then/anyOf',
    'params': {},
    'message': 'should match some schema in anyOf'
  },
  {
    'keyword': 'if',
    'dataPath': '',
    'schemaPath': '#/allOf/1/allOf/17/allOf/0/if',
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
