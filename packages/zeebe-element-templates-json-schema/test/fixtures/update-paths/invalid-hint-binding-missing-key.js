export const template = {
  'name': 'REST',
  'id': 'example.rest.v2',
  'version': 3,
  'appliesTo': [
    'bpmn:ServiceTask'
  ],
  'properties': [
    {
      'label': 'Endpoint',
      'type': 'String',
      'binding': {
        'type': 'zeebe:input',
        'name': 'endpoint'
      }
    }
  ],
  'updatePaths': [
    {
      'beforeVersion': 2,
      'hints': [
        {
          'from': { 'type': 'zeebe:input', 'name': 'timeout' },
          'to': { 'type': 'zeebe:taskHeader' }
        }
      ]
    }
  ]
};

export const errors = [
  {
    keyword: 'errorMessage',
    dataPath: '/updatePaths/0/hints/0/to',
    schemaPath: '#/definitions/properties/allOf/1/items/properties/binding/allOf/2/then/errorMessage',
    params: {
      errors: [
        {
          keyword: 'required',
          dataPath: '/updatePaths/0/hints/0/to',
          schemaPath: '#/definitions/properties/allOf/1/items/properties/binding/allOf/2/then/required',
          params: {
            missingProperty: 'key'
          },
          message: "should have required property 'key'",
          emUsed: true
        }
      ]
    },
    message: 'property.binding "zeebe:taskHeader" requires key'
  },
  {
    keyword: 'if',
    dataPath: '/updatePaths/0/hints/0/to',
    schemaPath: '#/definitions/properties/allOf/1/items/properties/binding/allOf/2/if',
    params: {
      failingKeyword: 'then'
    },
    message: 'should match "then" schema'
  },
  {
    keyword: 'type',
    dataPath: '',
    schemaPath: '#/oneOf/1/type',
    params: {
      type: 'array'
    },
    message: 'should be array'
  },
  {
    keyword: 'oneOf',
    dataPath: '',
    schemaPath: '#/oneOf',
    params: {
      passingSchemas: null
    },
    message: 'should match exactly one schema in oneOf'
  }
];
