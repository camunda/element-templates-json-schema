# Changelog

All notable changes to [@camunda/zeebe-element-templates-json-schema](https://github.com/camunda/element-templates-json-schema/packages/zeebe-element-templates-json-schema) are documented here. We use [semantic versioning](http://semver.org/) for releases.

## Unreleased

___Note:__ Yet to be released changes appear here._

* `FEAT`: add `zeebe:case` and `zeebe:stage` binding types ([#271](https://github.com/camunda/element-templates-json-schema/pull/271))

## 0.47.0

* `FEAT`: add `updatePaths` ([#270](https://github.com/camunda/element-templates-json-schema/pull/270))

## 0.46.0

* `FEAT`: allow `zeebe:agentDefinition` binding on `bpmn:ServiceTask` and `bpmn:AdHocSubProcess` ([#265](https://github.com/camunda/element-templates-json-schema/pull/265))

## 0.45.0

* `FEAT`: allow `businessId` as `zeebe:calledElement` binding property ([#263](https://github.com/camunda/element-templates-json-schema/pull/263))

## 0.44.0

* `FEAT`: support `Configuration` property type with `configurationTemplate` reference
* `FEAT`: support embedding configuration templates via `configurationTemplates`

## 0.43.0

* `FEAT`: add `zeebe:jobPriorityDefinition` binding type

## 0.42.0

* `FEAT`: support `isEmpty` condition ([#252](https://github.com/camunda/element-templates-json-schema/pull/252))
* `CHORE`: in-source `condition` schema aspect ([#253](https://github.com/camunda/element-templates-json-schema/pull/253))

## 0.41.1

* `FIX`: add previously missing `canceling` task listener event type ([#251](https://github.com/camunda/element-templates-json-schema/pull/251))

## 0.41.0

* `FEAT`: add `steps` and `presets` to Zeebe schema ([#243](https://github.com/camunda/element-templates-json-schema/pull/243))

## 0.40.0

* `FEAT`: add execution listener headers templating support ([#233](https://github.com/camunda/element-templates-json-schema/pull/233))
* `FIX`: deprecate `optional` property for input mappings ([#235](https://github.com/camunda/element-templates-json-schema/pull/235))

## 0.39.2

* `FIX`: deprecate `feel: optional` on non-editable properties ([#232](https://github.com/camunda/element-templates-json-schema/pull/232))

## 0.39.1

* `FIX`: restrict usage of template-defined `zeebe:output` bindings when `entriesVisible.outputs === true` ([#227](https://github.com/camunda/element-templates-json-schema/pull/227))

## 0.39.0

* `FEAT`: add deprecation warning for hidden property without `value` or `generatedValue` (except type is `zeebe:userTask`) ([#223](https://github.com/camunda/element-templates-json-schema/pull/223))

## 0.38.0

* `FEAT`: add schema support of templating execution and task listeners ([#224](https://github.com/camunda/element-templates-json-schema/pull/224))
* `FEAT`: allow controlling visibility of an execution and task listeners section via `entriesVisible` ([#224](https://github.com/camunda/element-templates-json-schema/pull/224))

## 0.37.0

* `FEAT`: allow `entriesVisible` to accept an object with property group ids to show them in properties panel with applied template ([#218](https://github.com/camunda/element-templates-json-schema/pull/218))

## 0.36.0

* `FEAT`: support templating conditional events ([#212](https://github.com/camunda/element-templates-json-schema/pull/212))

## 0.35.0

* `FEAT`: support templating timer events ([#209](https://github.com/camunda/element-templates-json-schema/pull/209))

## 0.34.0

* `FEAT`: support `zeebe:calledElement` variables propagation properties ([#210](https://github.com/camunda/element-templates-json-schema/pull/210))

## 0.33.0

* `FEAT`: support templating signal events ([#205](https://github.com/camunda/element-templates-json-schema/pull/205))

## 0.32.0

* `FEAT`: update descriptions ([#202](https://github.com/camunda/element-templates-json-schema/pull/202))

## 0.31.1

* `FIX`: allow to use `output*` properties without task definition in `bpmn:AdHocSubProcess`

## 0.31.0

* `FEAT`: support `activeElementsCollection` property on `zeebe:adHoc` ([#198](https://github.com/camunda/element-templates-json-schema/pull/198))
* `FIX`: deprecate `value` of a property with `feel: required` which doesn't start with `=` ([#196](https://github.com/camunda/element-templates-json-schema/pull/196))

## 0.30.0

* `FEAT`: support `zeebe:taskSchedule` ([#190](https://github.com/camunda/element-templates-json-schema/pull/190))
* `FEAT`: disallow `bpmn:cancelRemainingInstances`, `bpmn:completionCondition` and `zeebe:activeElementsCollection` when `zeebe:taskDefinition` present ([#194](https://github.com/camunda/element-templates-json-schema/pull/194))

## 0.29.0

* `FEAT`: support `zeebe:addHoc` ([#193](https://github.com/camunda/element-templates-json-schema/pull/193))

## 0.28.0

* `FEAT`: support `zeebe:priorityDefinition` ([#188](https://github.com/camunda/element-templates-json-schema/pull/188))

## 0.27.0

* `FEAT`: support `zeebe:assignmentDefinition` ([#186](https://github.com/camunda/element-templates-json-schema/pull/186))

## 0.26.0

* `FEAT`: support `bindingType` property for linked element extensions ([#173](https://github.com/camunda/element-templates-json-schema/pull/173), [#183](https://github.com/camunda/element-templates-json-schema/pull/183))

## 0.25.1

* `FIX`: ensure that `formId` and `externalResource` cannot be used together ([#175](https://github.com/camunda/element-templates-json-schema/pull/175))

## 0.25.0

* `FEAT`: require `feel` for `bpmn:Expression` properties ([#176](https://github.com/camunda/element-templates-json-schema/pull/176))
* `FIX`: fix invalid error message about binding type ([#178](https://github.com/camunda/element-templates-json-schema/pull/178))

## 0.24.0

* `FEAT`: support custom category ([#168](https://github.com/camunda/element-templates-json-schema/pull/168))
* `FEAT`: support `zeebe:script` binding ([#166](https://github.com/camunda/element-templates-json-schema/pull/166))
* `FEAT`: support `zeebe:calledDecision` binding ([#165](https://github.com/camunda/element-templates-json-schema/pull/165))
* `FEAT`: support `zeebe:formDefinition` binding ([#169](https://github.com/camunda/element-templates-json-schema/pull/169))

## 0.23.0

* `FEAT`: support `zeebe:userTask` binding property ([#162](https://github.com/camunda/element-templates-json-schema/pull/162))
* `FEAT`: support `keywords` property ([#159](https://github.com/camunda/element-templates-json-schema/pull/159))

## 0.22.3

* `FIX`: make `feel=static` the default value for `zeebe:input` and `zeebe:output` properties

### Notes

This release reverts the breaking changes introduced via [#154](https://github.com/camunda/element-templates-json-schema/pull/154) and [#156](https://github.com/camunda/element-templates-json-schema/pull/156). Any `feel` value out of the supported enum is allowed, but `static` is used if the property is missing.

## 0.22.2

* `FIX`: require `feel` to be `optional` or `static` for `Boolean` and `Number` inputs and outputs ([#156](https://github.com/camunda/element-templates-json-schema/pull/156))

## 0.22.1

* `FIX`: require `feel` to be `static` for `Boolean` and `Number` inputs and outputs ([#154](https://github.com/camunda/element-templates-json-schema/pull/154))

## 0.22.0

* `FEAT`: support `zeebe:linkedResource` binding ([#153](https://github.com/camunda/element-templates-json-schema/pull/153))

## 0.21.0

* `FEAT`: support `engines` field ([#146](https://github.com/camunda/element-templates-json-schema/issues/146))

## 0.20.0

* `FEAT`: support `placeholder` property

## 0.19.2

* `FIX`: allow number values for `Number` properties ([#138](https://github.com/camunda/element-templates-json-schema/issues/138))
* `FIX`: enforce string value for `feel: required` properties ([#139](https://github.com/camunda/element-templates-json-schema/pull/139))

## 0.19.1

* `FIX`: remove broken condition-on-itself subschemas for allOf and choices ([#133](https://github.com/camunda/element-templates-json-schema/issues/133))

## 0.19.0

* `FEAT`: support `Boolean` and `Number` on all bindings ([#132](https://github.com/camunda/element-templates-json-schema/pull/132))
* `FEAT`: add FEEL value `static` for `Boolean` and `Number` types ([#132](https://github.com/camunda/element-templates-json-schema/pull/132))

## 0.18.0

* `FEAT`: disallow condition depending on containing property ([#125](https://github.com/camunda/element-templates-json-schema/issues/125))

## 0.17.0

* `FEAT`: support `zeebe:calledElement` binding ([#123](https://github.com/camunda/element-templates-json-schema/pull/123))

## 0.16.1

* `FIX`: disallow `bpmn:Message#zeebe:subscription#property` binding for `bpmn:SendTask`

## 0.16.0

* `FEAT`: support `isActive` condition ([#120](https://github.com/camunda/element-templates-json-schema/pull/120))

## 0.15.0

* `FEAT`: support receive and send task templating ([#118](https://github.com/camunda/element-templates-json-schema/pull/118))

## 0.14.0

* `FEAT`: add `zeebe:taskDefinition` binding ([#117](https://github.com/camunda/element-templates-json-schema/pull/117))
* `FEAT`: mark `zeebe:taskDefinition:type` as deprecated ([#117](https://github.com/camunda/element-templates-json-schema/pull/117))
* `FEAT`: remove `zeebe:taskDefinition:retries` binding ([#117](https://github.com/camunda/element-templates-json-schema/pull/117))

### Breaking Changes

* The `zeebe:taskDefinition:retries` binding is removed. Replace the usage with `zeebe:taskDefinition` and set the `retries` property on the binding.

## 0.13.0

* `FEAT`: support `groups/openByDefault` property ([#114](https://github.com/camunda/element-templates-json-schema/pull/114))

## 0.12.0

* `FEAT`: support conditions in dropdown choices ([#107](https://github.com/camunda/element-templates-json-schema/pull/107))

## 0.11.0

* `FEAT`: add deprecation attribute ([#70](https://github.com/camunda/element-templates-json-schema/issues/70))

## 0.10.0

* `FEAT`: support tooltips in template groups and properties ([#104](https://github.com/camunda/element-templates-json-schema/pull/104))

## 0.9.0

* `FEAT`: support `generatedValue` on `String` and `Text` elements ([#97](https://github.com/camunda/element-templates-json-schema/pull/97))
* `FEAT`: support message bindings ([#96](https://github.com/camunda/element-templates-json-schema/issues/96))

## 0.8.0

* `FIX`: support `language` on `Text` elements ([#89](https://github.com/camunda/element-templates-json-schema/issues/89))
* `FEAT`: support `zeebe:taskDefinition:retries` ([#90](https://github.com/camunda/element-templates-json-schema/issues/90))
* `FEAT`: support multiple conditions for property ([#91](https://github.com/camunda/element-templates-json-schema/issues/91))

## 0.7.0

* `FEAT`: support `optional` for `zeebe:taskHeader` binding ([#87](https://github.com/camunda/element-templates-json-schema/pull/87))
* `CHORE`: drop esm ([#73](https://github.com/camunda/element-templates-json-schema/pull/73))

## 0.6.0

* `FEAT`: support `zeebe:property` binding ([#65](https://github.com/camunda/element-templates-json-schema/issues/65))
* `FIX`: correct `version` definition ([#58](https://github.com/camunda/element-templates-json-schema/issues/58))

## 0.5.0-alpha.1

* `FEAT`: separate custom error messages from schema ([#57](https://github.com/camunda/element-templates-json-schema/pull/57))

## 0.5.0-alpha.0

* `FEAT`: allow to set condition for property ([#54](https://github.com/camunda/element-templates-json-schema/issues/54))

## 0.4.1

* `FIX`: require `value` for element type property ([#53](https://github.com/camunda/element-templates-json-schema/pull/53))

## 0.4.0

* `FEAT`: add `icon` property ([#50](https://github.com/camunda/element-templates-json-schema/issues/50))
## 0.3.0

* `FEAT`: add `elementType` property ([#48](https://github.com/camunda/element-templates-json-schema/pull/48))
* `FEAT`: add `documentationRef` property ([#47](https://github.com/camunda/element-templates-json-schema/pull/47))

## 0.2.0

* `FEAT`: add `feel` property ([#46](https://github.com/camunda/element-templates-json-schema/pull/46))
* `FEAT`: provide better editor annotations ([#45](https://github.com/camunda/element-templates-json-schema/pull/45))

## 0.1.0

* `FEAT`: initial version :tada:
