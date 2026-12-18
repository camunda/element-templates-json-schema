const { expect } = require('chai');

const util = require('util');

const schema = require('../../resources/schema.json');

const errorMessages = require('../../resources/error-messages.json');

const {
  createValidator
} = require('../../../element-templates-json-schema-shared/test/helpers');

const validator = createValidator(schema, errorMessages);

// we save this for some other shinanigans
const iit = it;

function validateTemplate(template) {

  const valid = validator(template);

  const errors = validator.errors;

  return {
    valid,
    errors
  };
}

function createTest(name, file, it) {

  if (!file) {
    file = `../fixtures/${name}.js`;
  }

  it(name, async function() {

    // given
    const testDefinition = await import(file);

    const {
      errors: expectedErrors,
      template
    } = testDefinition;

    // when
    const {
      errors
    } = validateTemplate(template);

    // then
    expect(errors).to.eqlErrors(expectedErrors);
  });
}


describe('validation', function() {

  function it(name, file) {
    return createTest(name, file, iit);
  }

  it.only = function only(name, file) {
    return createTest(name, file, iit.only);
  };

  it.skip = function skip(name, file) {
    return createTest(name, file, iit.skip);
  };

  describe('should validate single template', function() {

    it('cloud-rest-connector');


    it('missing-type');


    it('missing-applies-to');


    it('missing-template-name');


    it('missing-template-id');


    it('missing-properties');


    it('missing-binding');


    it('applies-to-single');


    it('number-value');


    it('additional-property');


    it('invalid-binding-type');


    it('invalid-listener-properties');


    it('choices-missing-value');


    it('choices-missing-name');


    it('missing-choices');


    it('missing-binding-zeebe-output-source');


    it('missing-binding-zeebe-input-name');


    it('missing-binding-zeebe-header-key');


    it('valid-zeebe-input-feel');


    it('valid-zeebe-output-feel');


    it('with-version');


    it('invalid-version');


    it('constraints');


    it('deprecated-bool');


    it('deprecated-invalid');


    it('deprecated-object');


    it('invalid-constraints');


    it('invalid-applies-to');


    it('entries-visible-boolean');


    it('entries-visible-object');


    it('entries-visible-invalid');


    it('entries-visible-invalid-key');


    it('entries-visible-outputs-with-output-binding');


    it('entries-visible-outputs-without-output-binding');


    it('feel');


    it('feel-missing-type');


    it('feel-missing-type-multiple-templates');


    it('feel-type-mismatch');


    it('feel-value-mismatch');


    it('language');


    it('pattern-string');


    it('optional-valid');


    it('optional-invalid-type');


    it('optional-invalid-not-empty');


    it('documentation-ref');


    it('invalid-documentation-ref');


    it('element-type');


    it('element-type-no-value');


    it('element-type-invalid');


    describe('element type - event definition', function() {

      it('element-type-event-definition');


      it('element-type-event-definition-invalid');


      it('element-type-event-definition-invalid-element');
    });


    describe('property type - binding type', function() {

      it('invalid-property-type');


      it('invalid-zeebe-input-type');


      it('invalid-zeebe-output-type');


      it('invalid-zeebe-task-header-type');


      it('invalid-zeebe-task-definition-type-type');


      it('invalid-zeebe-task-definition');

    });


    describe('zeebe:property', function() {

      it('zeebe-property-type');

      it('invalid-zeebe-property-type');

    });


    describe('grouping', function() {

      it('groups');


      it('groups-missing-id');


      it('groups-missing-label');


      it('groups-wrong-open-state');

    });


    describe('categories', function() {

      it('category');

      it('category-only-id');

      it('category-only-name');
    });


    describe('icons', function() {

      it('icon');


      it('icon-https');


      it('icon-encoded-url');


      it('invalid-icon-raw-svg');


      it('invalid-icon-malformed-data-uri');


      it('invalid-icon-missing-contents');

    });


    describe('condition', function() {

      it('condition');


      it('condition-missing-property');


      it('condition-missing-condition-keyword');


      it('condition-wrong-types');


      it('condition-default-type');


      it('condition-wrong-type');


      it('condition-multiple');


      it('condition-empty-allMatch');


      it('condition-allMatch-one-condition');


      it('condition-dropdown-choices');


      it('condition-dropdown-choices-invalid');


      it('condition-on-itself');


      it('condition-on-itself-allMatch');


      it('condition-on-itself-dropdown-choices');
    });


    describe('message property', function() {

      it('message-property-valid');


      it('message-property-invalid');


      it('message-property-invalid-event-definition');
    });


    describe('message subscription property', function() {

      it('message-subscription-property-valid');


      it('message-subscription-property-invalid');


      it('message-subscription-property-invalid-event-definition');


      it('message-subscription-property-invalid-element-type');
    });


    describe('signal', function() {

      it('signal/valid');


      it('signal/valid-feel');


      it('signal/missing-event-definition');


      it('signal/invalid-event-definition');


      it('signal/invalid-element-type');


      it('signal/missing-property');


      it('signal/missing-property-name');


      it('signal/invalid-property');


      it('signal/invalid-type');
    });


    describe('timer', function() {

      it('timer/valid');


      it('timer/valid-feel');


      it('timer/missing-event-definition');


      it('timer/invalid-event-definition');


      it('timer/invalid-element-type');


      it('timer/invalid-type');


      it('timer/missing-property');


      it('timer/multiple-properties');


      it('timer/invalid-binding-name');


      it('timer/invalid-time-cycle-intermediate-event');
    });


    describe('conditional event', function() {

      it('conditional-event/valid');


      it('conditional-event/event-definition');


      it('conditional-event/invalid-event-definition');


      it('conditional-event/condition');


      it('conditional-event/invalid-condition-type');


      it('conditional-event/invalid-condition-feel');


      it('conditional-event/invalid-condition-property');


      it('conditional-event/conditional-filter');


      it('conditional-event/invalid-conditional-filter-type');


      it('conditional-event/invalid-conditional-filter-property');

    });


    describe('generated value', function() {

      it('generated-value-valid');


      it('generated-value-invalid');


      it('generated-value-clash');
    });


    describe('Hidden without value or generatedValue', function() {

      it('hidden-without-value');

      it('hidden-with-value');

      it('hidden-with-generated-value');

    });


    describe('tooltip', function() {

      it('tooltip');

      it('tooltip-invalid');

    });


    describe('zeebe:taskDefinition', function() {

      it('zeebe-task-definition');

      it('invalid-zeebe-task-definition');

      it('script-task-job-worker');
    });


    describe('zeebe:calledElement', function() {

      it('called-element');

      it('called-element-applies-to-only');

      it('called-element-business-id');

      it('called-element-business-id-max-length');

      it('called-element-business-id-too-long');

      it('called-element-business-id-feel-not-length-checked');

      it('called-element-invalid-applies-to-no-element-type');

      it('called-element-invalid-element-type');

      it('called-element-invalid-multiple-applies-to-no-element-type');

      it('called-element-invalid-property');

      it('called-element-missing-processId');

      it('called-element-missing-property');

      it('called-element-propagate-variables');

      it('called-element-propagate-variables-invalid');

      it('called-element-propagate-child-variables-with-output');

      it('called-element-with-io-mapping');
    });

    describe('zeebe:script', function() {

      it('script-task');

      it('script-task-applies-to-only');

      it('script-task-invalid-applies-to-no-element-type');

      it('script-task-invalid-element-type');

      it('script-task-invalid-multiple-applies-to-no-element-type');

      it('script-task-invalid-property');

      it('script-task-missing-property');

      it('script-task-invalid-feel-resultVariable');

      it('script-task-invalid-expression-feel-optional');

      it('script-task-expression-feel-required');

      it('script-task-invalid-type');

      it('script-task-conflicting-bindings');

      it('script-task-conflicting-deprecated-bindings');
    });


    describe('zeebe:linkedResource', function() {

      it('linked-resource');

      it('linked-resource-invalid-property');

      it('linked-resource-missing-linkName');

    });


    describe('placeholder', function() {

      it('placeholder');

      it('placeholder-invalid-property');

      it('placeholder-invalid-type');
    });


    describe('engines', function() {

      it('engines');

      it('engines-no-camunda');

      it('engines-invalid');

      it('engines-invalid-version');
    });


    describe('keywords', function() {

      it('keywords');

      it('invalid-keywords');

      it('invalid-keywords-array');

    });


    describe('zeebe:userTask', function() {

      it('zeebe-user-task');

      it('zeebe-user-task-invalid');

    });


    describe('zeebe:formDefinition', function() {

      it('form-definition-invalid-element-type');

      it('form-definition-invalid-external-reference-and-formId');

      it('form-definition-invalid-formId-feel');

      it('form-definition-missing-zeebe-user-task');

      it('form-definition-with-external-reference');

      it('form-definition-with-external-reference-feel');

      it('form-definition-with-external-reference-invalid-property-bindingType');

      it('form-definition-with-formId');

      it('form-definition-invalid-type-number');

      it('form-definition-invalid-type-boolean');

    });


    describe('zeebe:calledDecision', function() {

      it('called-decision');

      it('called-decision-missing-decisionId');

      it('called-decision-missing-resultVariable');

      it('called-decision-missing-element-type');

      it('called-decision-invalid-property');

      it('called-decision-invalid-element-type');

      it('called-decision-invalid-feel-resultVariable');
    });


    describe('bpmn:businessRuleTask', function() {
      it('business-rule-task-task-definition');

      it('business-rule-task-conflicting-bindings');

      it('business-rule-task-conflicting-deprecated-bindings');
    });


    describe('property', function() {

      it('property/valid-feel-required');


      it('property/invalid-missing-feel-completion-condition');


      it('property/invalid-missing-feel-activation-condition');


      it('property/invalid-missing-feel-condition-expression');
    });


    describe('property bindingType', function() {

      const testCases = [
        'deployment',
        'dropdown',
        'dropdown-invalid-choices',
        'invalid-feel',
        'invalid-input-type',
        'invalid-value',
        'latest',
        'missing-property-binding-type',
        'missing-property-versionTag',
        'versionTag',
        'versionTag-invalid-feel',
        'versionTag-invalid-unconditional',
        'versionTag-invalid-input-type'
      ];

      describe('additional property', function() {

        it('binding-type/additional-property');
      });

      describe('called decision', function() {

        for (const testCase of testCases) {
          it(`binding-type/called-decision/${testCase}`);
        }
      });


      describe('form definition', function() {
        for (const testCase of testCases) {
          it(`binding-type/form-definition/${testCase}`);
        }
      });


      describe('called element', function() {
        for (const testCase of testCases) {
          it(`binding-type/called-element/${testCase}`);
        }
      });


      describe('linked resource', function() {
        for (const testCase of testCases) {
          it(`binding-type/linked-resource/${testCase}`);
        }
      });

    });

    describe('zeebe:assignmentDefinition', function() {


      it('assignment-definition/invalid-element-type');

      it('assignment-definition/invalid-input-type');

      it('assignment-definition/invalid-property');

      it('assignment-definition/missing-property');

      it('assignment-definition/missing-zeebe-user-task');

      it('assignment-definition/valid-all-properties');

      it('assignment-definition/valid-assignee');

      it('assignment-definition/valid-candidateGroups');

      it('assignment-definition/valid-candidateUsers');

      it('assignment-definition/valid-with-feel');

    });

    describe('steps and presets', function() {

      it('steps-flat');

      it('steps-nested');

      it('step-both-children-and-presetId');

      it('step-neither');

      it('step-missing-name');

      it('preset-missing-properties');

    });


    describe('updatePaths', function() {

      it('update-paths/valid');

      it('update-paths/valid-without-hints');

      it('update-paths/invalid-migration-path-before-version');

      it('update-paths/invalid-path-missing-identifier');

      it('update-paths/invalid-update-path-message');

      it('update-paths/invalid-hint-missing-to');

      it('update-paths/invalid-hint-binding-missing-name');

      it('update-paths/invalid-hint-binding-missing-key');

      it('update-paths/invalid-hint-values-type');

    });


    describe('zeebe:adHoc', function() {

      it('ad-hoc/invalid-bpmn-ad-hoc-impl-properties');

      it('ad-hoc/invalid-element-type');

      it('ad-hoc/invalid-feel-output-collection');

      it('ad-hoc/invalid-input-type');

      it('ad-hoc/invalid-missing-feel-output-element');

      it('ad-hoc/invalid-property');

      it('ad-hoc/missing-output-collection');

      it('ad-hoc/missing-output-element');

      it('ad-hoc/missing-output-element-feel');

      it('ad-hoc/valid');

    });

  });


  describe('zeebe:case', function() {

    it('case/invalid-element-type');

    it('case/invalid-feel');

    it('case/invalid-input-type');

    it('case/invalid-property');

    it('case/valid');

    it('case/valid-hidden');

  });


  describe('zeebe:stage', function() {

    it('stage/invalid-element-type');

    it('stage/invalid-feel');

    it('stage/invalid-input-type');

    it('stage/invalid-property');

    it('stage/invalid-value');

    it('stage/valid');

    it('stage/valid-ad-hoc');

  });


  describe('zeebe:priorityDefinition', function() {

    it('priority-definition/invalid-element-type');

    it('priority-definition/invalid-input-types');

    it('priority-definition/invalid-property');

    it('priority-definition/invalid-values');

    it('priority-definition/missing-zeebe-user-task');

    it('priority-definition/valid');

    it('priority-definition/valid-with-feel');

  });


  describe('zeebe:jobPriorityDefinition', function() {

    it('job-priority-definition/invalid-element-type');

    it('job-priority-definition/invalid-missing-element-type');

    it('job-priority-definition/invalid-missing-event-definition');

    it('job-priority-definition/invalid-property');

    it('job-priority-definition/invalid-string-type');

    it('job-priority-definition/invalid-input-types');

    it('job-priority-definition/invalid-values');

    it('job-priority-definition/invalid-hidden-dropdown-values');

    it('job-priority-definition/valid');

    it('job-priority-definition/valid-feel');

    it('job-priority-definition/valid-applies-to');

    it('job-priority-definition/valid-message-throw-event');

    it('job-priority-definition/valid-message-end-event');

    it('job-priority-definition/valid-send-task');

  });


  describe('zeebe:agentDefinition', function() {

    it('agent-definition/valid-service-task');

    it('agent-definition/valid-service-task-appliesTo-only');

    it('agent-definition/valid-adhoc-sub-process');

    it('agent-definition/valid-dropdown-choices');

    it('agent-definition/invalid-wrong-element-type');

    it('agent-definition/invalid-value-for-service-task');

    it('agent-definition/invalid-value-for-adhoc');

    it('agent-definition/invalid-value-appliesTo-only');

    it('agent-definition/invalid-property');

    it('agent-definition/invalid-input-types');

    it('agent-definition/invalid-both-element-types');

  });


  describe('zeebe:taskSchedule', function() {

    it('task-schedule/invalid-element-type');

    it('task-schedule/invalid-input-type');

    it('task-schedule/invalid-iso-date-value');

    it('task-schedule/invalid-property');

    it('task-schedule/invalid-value');

    it('task-schedule/missing-property');

    it('task-schedule/missing-zeebe-user-task');

    it('task-schedule/valid');

    it('task-schedule/valid-feel');

  });


  describe('zeebe:executionListener', function() {

    it('execution-listener/valid');

    it('execution-listener/invalid-type');

    it('execution-listener/invalid-event-type');

    it('execution-listener/missing-event-type');

    it('execution-listener/missing-entries-visible');

    it('execution-listener/invalid-missing-value');

    it('execution-listener/valid-headers');

    it('execution-listener/invalid-headers');

    it('execution-listener/headers-on-non-execution-listener');

  });


  describe('zeebe:taskListener', function() {

    it('task-listener/valid');

    it('task-listener/invalid-type');

    it('task-listener/invalid-event-type');

    it('task-listener/missing-event-type');

    it('task-listener/invalid-applies-to');

    it('task-listener/valid-element-type');

    it('task-listener/invalid-element-type');

    it('task-listener/invalid-entries-visible');

    it('task-listener/invalid-missing-type');

    it('task-listener/invalid-missing-value');

  });


  describe('Configuration', function() {

    it('configuration-property');

    it('configuration-property-inbound');

    it('configuration-property-with-version');

    it('configuration-property-invalid-version');

    it('configuration-property-missing-template');

    it('configuration-property-invalid-binding');

    it('configuration-templates-invalid');

  });

});


// helpers /////////////////

// eslint-disable-next-line no-unused-vars
function printNested(object) {
  console.log(util.inspect(object, {
    showHidden: false,
    depth: null,
    colors: true
  }));
}
