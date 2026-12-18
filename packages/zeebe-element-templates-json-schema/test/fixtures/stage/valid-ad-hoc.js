export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Ad-hoc stage',
  'id': 'io.camunda.examples.Stage.ValidAdHoc',
  'version': 1,
  'appliesTo': [
    'bpmn:AdHocSubProcess'
  ],
  'elementType': {
    'value': 'bpmn:AdHocSubProcess'
  },
  'properties': [
    {
      'type': 'Boolean',
      'value': false,
      'binding': {
        'type': 'zeebe:stage',
        'property': 'alternative'
      },
      'label': 'Alternative'
    }
  ]
};

export const errors = null;
