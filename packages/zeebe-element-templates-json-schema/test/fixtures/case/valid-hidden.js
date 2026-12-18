export const template = {
  '$schema': 'https://unpkg.com/@camunda/zeebe-element-templates-json-schema/resources/schema.json',
  'name': 'Case',
  'id': 'io.camunda.examples.Case.ValidHidden',
  'version': 1,
  'appliesTo': [
    'bpmn:Process'
  ],
  'elementType': {
    'value': 'bpmn:Process'
  },
  'properties': [
    {
      'type': 'Hidden',
      'binding': {
        'type': 'zeebe:case',
        'property': 'title'
      },
      'value': 'caseTitle'
    }
  ]
};

export const errors = null;
