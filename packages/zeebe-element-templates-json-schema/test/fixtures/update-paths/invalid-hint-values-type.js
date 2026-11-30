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
          'to': { 'type': 'zeebe:input', 'name': 'requestTimeout' },
          'values': { '30': { 'seconds': 30 } }
        }
      ]
    }
  ]
};


export const errors = [
  {
    keyword: 'type',
    dataPath: '/updatePaths/0/hints/0/values/30',
    schemaPath: '#/properties/values/additionalProperties/type',
    params: {
      type: [ 'string', 'number', 'boolean' ]
    },
    message: 'should be string,number,boolean'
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
