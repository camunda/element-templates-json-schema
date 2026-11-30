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
      'templateId': 'example.rest',
      'beforeVersion': 2
    }
  ]
};

export const errors = [
  {
    keyword: 'errorMessage',
    dataPath: '/updatePaths/0',
    schemaPath: '#/properties/updatePaths/items/errorMessage',
    params: {
      errors: [
        {
          keyword: 'oneOf',
          dataPath: '/updatePaths/0',
          schemaPath: '#/properties/updatePaths/items/oneOf',
          params: {
            passingSchemas: [
              0,
              1
            ]
          },
          message: 'should match exactly one schema in oneOf',
          emUsed: true
        }
      ]
    },
    message: 'update path requires exactly one of beforeVersion or templateId'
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
