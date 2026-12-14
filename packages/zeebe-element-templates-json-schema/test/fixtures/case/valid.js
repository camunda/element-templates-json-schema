export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Case',
  'id': 'io.camunda.examples.Case.Valid',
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
      }
    }
  ]
};

export const errors = null;
