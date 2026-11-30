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
      'message': 'Update available.'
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
          keyword: 'dependencies',
          dataPath: '/updatePaths/0',
          schemaPath: '#/properties/updatePaths/items/dependencies',
          params: {
            property: 'message',
            missingProperty: 'templateId',
            depsCount: 1,
            deps: 'templateId'
          },
          message: 'should have property templateId when property message is present',
          emUsed: true
        }
      ]
    },
    message: 'message is only allowed on migration paths'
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
