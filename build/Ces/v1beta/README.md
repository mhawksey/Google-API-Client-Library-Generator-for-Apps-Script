# Gemini Enterprise for Customer Experience API - Apps Script Client Library

Auto-generated client library for using the **Gemini Enterprise for Customer Experience API (version: v1beta)** in Google Apps Script.

## Metadata

- **Last Checked:** Fri, 01 Jan 2027 00:43:09 GMT
- **Last Modified:** Fri, 01 Jan 2027 00:43:09 GMT
- **Created:** Sun, 01 Mar 2026 00:25:08 GMT



---

## API Reference

### `projects`

### `projects.locations`

#### `projects.locations.updateSecuritySettings()`

Updates the security settings for the project and location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the security settings. Format: `projects/{project}/locations/{location}/securitySettings` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.list()`

Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field:

* **Global locations**: If `name` is empty, the method lists the public locations available to all projects.

* **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.extraLocationTypes` | `string` | No | Optional. Do not use this field unless explicitly documented otherwise. This is primarily for internal usage. |
| `params.pageToken` | `string` | No | A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page. |
| `params.pageSize` | `integer` | No | The maximum number of results to return. If not set, the service selects a default. |
| `params.name` | `string` | Yes | The resource that owns the locations collection, if applicable. |
| `params.filter` | `string` | No | A filter to narrow down results to a preferred subset. The filtering language accepts strings like `"displayName=tokyo"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160). |

#### `projects.locations.getSecuritySettings()`

Retrieves the security settings for the project and location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the security settings to retrieve. Format: `projects/{project}/locations/{location}/securitySettings` |

#### `projects.locations.get()`

Gets information about a location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Resource name for the location. |

### `projects.locations.dlpTemplates`

#### `projects.locations.dlpTemplates.delete()`

Deletes a project-local Cloud DLP template using the caller's credentials, or unlinks a cross-project or organization template previously linked via `CreateDlpTemplate`.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The location the template is used in. Format: `projects/{project}/locations/{location}`. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.dlpTemplates.getLookup()`

Gets a Cloud DLP inspect or de-identify template, including its full configuration, using the caller's credentials.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.dlpTemplate` | `string` | No | Required. The Cloud DLP template resource name, in the Cloud DLP location compatible with `parent`. Format: `projects/{project}/locations/{location}/inspectTemplates/{template}`, `organizations/{organization}/locations/{location}/inspectTemplates/{template}`, `projects/{project}/locations/{location}/deidentifyTemplates/{template}`, or `organizations/{organization}/locations/{location}/deidentifyTemplates/{template}`. |
| `params.parent` | `string` | Yes | Required. The location the template is used in. Format: `projects/{project}/locations/{location}`. |

#### `projects.locations.dlpTemplates.create()`

Creates a Cloud DLP inspect or de-identify template from a redaction preset, a full configuration, or a copy of an existing template, using the caller's credentials.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The location the template is used in. Format: `projects/{project}/locations/{location}`. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.dlpTemplates.update()`

Updates a Cloud DLP template in place, using the caller's credentials. Only project-level templates created by CES that no app uses can be updated; otherwise use `CreateDlpTemplate` with `copy_of`.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The location the template is used in. Format: `projects/{project}/locations/{location}`. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.dlpTemplates.list()`

Lists the Cloud DLP inspect and de-identify templates available for redaction in the location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The location to list Cloud DLP templates for. Format: `projects/{project}/locations/{location}`. |
| `params.pageSize` | `integer` | No | Optional. The maximum number of templates to return. The service may return fewer than this value. If unspecified, at most 50 templates will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. |
| `params.pageToken` | `string` | No | Optional. The `next_page_token` value returned from a previous `ListDlpTemplates` call. |
| `params.type` | `string` | No | Optional. Filter by Cloud DLP template type. If unspecified, both inspect and de-identify templates are returned. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the templates. See https://google.aip.dev/160 for more details. Currently supports `preset_id != ""` to return built-in regionalized CES redaction starter presets (with their full Cloud DLP `config` populated, regardless of whether templates with the same default names have already been created in Cloud DLP). Unsupported non-empty filters fail with `INVALID_ARGUMENT`. |
| `params.organizationId` | `string` | No | Optional. Organization ID (`{organization}`) to list organization-level Cloud DLP templates under `organizations/{organization}/locations/{location}` instead of project-level templates. |

### `projects.locations.operations`

#### `projects.locations.operations.list()`

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.returnPartialSuccess` | `boolean` | No | When set to `true`, operations that are reachable are returned as normal, and those that are unreachable are returned in the ListOperationsResponse.unreachable field. This can only be `true` when reading across collections. For example, when `parent` is set to `"projects/example/locations/-"`. This field is not supported by default and will result in an `UNIMPLEMENTED` error if set unless explicitly documented otherwise in service or product specific documentation. |
| `params.pageSize` | `integer` | No | The standard list page size. |
| `params.name` | `string` | Yes | The name of the operation's parent resource. |
| `params.filter` | `string` | No | The standard list filter. |
| `params.pageToken` | `string` | No | The standard list page token. |

#### `projects.locations.operations.delete()`

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | The name of the operation resource to be deleted. |

#### `projects.locations.operations.cancel()`

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | The name of the operation resource to be cancelled. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.operations.get()`

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | The name of the operation resource. |

### `projects.locations.apps`

#### `projects.locations.apps.getExtendedAgentCard()`

Gets the extended agent card for the authenticated agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |

#### `projects.locations.apps.runAssistant()`

Runs the assistant agent for the specified assistant session.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.app` | `string` | Yes | Required. The app to run assistant for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.chatAiAssistant()`

Runs Arc, the AI assistant, for the specified assistant session.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.app` | `string` | Yes | Required. The app to run assistant for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.exportApp()`

Exports the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to export. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.copyApp()`

Copies an existing app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the source app to copy. Format: projects/{project}/locations/{location}/apps/{app} |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.patch()`

Updates the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.name` | `string` | Yes | Identifier. The unique identifier of the app. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.executeTool()`

Executes the given tool with the given arguments.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app which the tool/toolset belongs to. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.testRedaction()`

Tests how the app's redaction settings redact the given conversation turns. Uses the same redaction step as live sessions, but nothing is stored or logged.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.app` | `string` | Yes | Required. The resource name of the app whose redaction settings are applied. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.list()`

Lists apps in the given project and location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the apps. See https://google.aip.dev/160 for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListApps call. |
| `params.parent` | `string` | Yes | Required. The resource name of the location to list apps from. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |

#### `projects.locations.apps.runEvaluation()`

Runs an evaluation of the app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.app` | `string` | Yes | Required. The app to evaluate. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.importApp()`

Imports the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent resource name with the location of the app to import. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.importEvaluations()`

Imports evaluations into the app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The app to import the evaluations into. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.create()`

Creates a new app in the given project and location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.appId` | `string` | No | Optional. The ID to use for the app, which will become the final component of the app's resource name. If not provided, a unique ID will be automatically assigned for the app. |
| `params.parent` | `string` | Yes | Required. The resource name of the location to create an app in. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.delete()`

Deletes the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the app. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the app, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.generateOnboardingSuggestions()`

Generates personalized onboarding suggestions for the Arc zero state: classifies the requesting user (new / exploring / returning) from their assistant-session history in the app and returns suggestion chips (resume a session, continue work, or start something new) to render before any message is sent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The app whose zero state is being rendered. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.generateAppResource()`

Generates specific resources (e.g. agent) in the app using LLM assistant.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to generate the resource for. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.testPersonaVoice()`

Tests the voice of a persona. Also accepts a default persona.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.app` | `string` | Yes | Required. the resource name of the app to test the persona voice for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.syncAppConfig()`

Pulls the latest changes from the remote Git repository and applies them to the console.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to sync. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.retrieveToolSchema()`

Retrieve the schema of the given tool. The schema is computed on the fly for the given instance of the tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app which the tool/toolset belongs to. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.get()`

Gets details of the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to retrieve. |

#### `projects.locations.apps.commitAndPushAppConfig()`

Commits local console changes and pushes them to the remote Git repository.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to commit and push. Format: projects/{project}/locations/{location}/apps/{app} |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.resolveGitOpsConflicts()`

Resolves SCM conflicts by transactionally applying merged configurations to Spanner and re-anchoring baseline commit pointers.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to resolve conflicts for. Format: projects/{project}/locations/{location}/apps/{app} |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.fetchGitStatus()`

Fetches the Git status of the app configuration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app. |

### `projects.locations.apps.assistantSessions`

#### `projects.locations.apps.assistantSessions.cancelAssistantTurn()`

Cancels the assistant session's in-flight turn, if any: the explicit user stop for a turn running detached from any stream. A cancel landing on a task that does not host the turn preempts it through the session turn epoch instead, ending it within one lease renewal.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The assistant session whose in-flight turn to cancel. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.assistantSessions.streamChatAiAssistant()`

Runs Arc, the AI assistant, for the specified assistant session in a streaming fashion.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The assistant session to be used to run the assistant. Format: `projects/{project}/locations/{location}/apps/{app}/assistantSessions/{assistant_session}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.assistantSessions.get()`

Gets details of the specified assistant session.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the assistant session to retrieve. Format: `projects/{project}/locations/{location}/apps/{app}/assistantSessions/{assistant_session}` |

#### `projects.locations.apps.assistantSessions.delete()`

Deletes the specified assistant session.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the assistant session to delete. Format: `projects/{project}/locations/{location}/apps/{app}/assistantSessions/{assistant_session}` |

#### `projects.locations.apps.assistantSessions.create()`

Creates a new assistant session in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The app to create the assistant session in Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.assistantSessions.list()`

Lists all assistant sessions in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AssistantService.ListAssistantSessions call. |
| `params.parent` | `string` | Yes | Required. The app to list assistant sessions from. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the assistant sessions. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.assistantSessions.patch()`

Updates the specified assistant session.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all mutable fields (`display_name`, `pinned`) will be updated. |
| `params.name` | `string` | Yes | Required. Identifier. The unique identifier of the session. Format: `projects/{project}/locations/{location}/apps/{app}/assistantSessions/{session}` |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.changelogs`

#### `projects.locations.apps.changelogs.get()`

Gets the specified changelog.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the changelog to retrieve. |

#### `projects.locations.apps.changelogs.list()`

Lists the changelogs of the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListChangelogs call. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list changelogs from. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the changelogs. See https://google.aip.dev/160 for more details. The filter string can be used to filter by `action`, `resource_type`, `resource_name`, `author`, and `create_time`. The `:` comparator can be used for case-insensitive partial matching on string fields, while `=` performs an exact case-sensitive match. Examples: * `action:update` (case-insensitive partial match) * `action="Create"` (case-sensitive exact match) * `resource_type:agent` * `resource_name:my-agent` * `author:me@example.com` * `create_time > "2025-01-01T00:00:00Z"` * `create_time <= "2025-01-01T00:00:00Z" AND resource_type:tool` |
| `params.view` | `string` | No | Optional. Specifies whether response should include all fields or just the metadata. |

### `projects.locations.apps.examples`

#### `projects.locations.apps.examples.create()`

Creates a new example in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create an example in. |
| `params.exampleId` | `string` | No | Optional. The ID to use for the example, which will become the final component of the example's resource name. If not provided, a unique ID will be automatically assigned for the example. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.examples.get()`

Gets details of the specified example.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the example to retrieve. |

#### `projects.locations.apps.examples.list()`

Lists examples in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list examples from. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListExamples call. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the examples. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.examples.patch()`

Updates the specified example.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.name` | `string` | Yes | Identifier. The unique identifier of the example. Format: `projects/{project}/locations/{location}/apps/{app}/examples/{example}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.examples.delete()`

Deletes the specified example.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the example to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the example. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the example, deletion will be blocked and an ABORTED error will be returned. |

### `projects.locations.apps.message`

#### `projects.locations.apps.message.send()`

Sends a message to an agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.message.stream()`

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.guardrails`

#### `projects.locations.apps.guardrails.create()`

Creates a new guardrail in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create a guardrail in. |
| `params.guardrailId` | `string` | No | Optional. The ID to use for the guardrail, which will become the final component of the guardrail's resource name. If not provided, a unique ID will be automatically assigned for the guardrail. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.guardrails.list()`

Lists guardrails in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to list guardrails from. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the guardrails. See https://google.aip.dev/160 for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListGuardrails call. |

#### `projects.locations.apps.guardrails.get()`

Gets details of the specified guardrail.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the guardrail to retrieve. |

#### `projects.locations.apps.guardrails.patch()`

Updates the specified guardrail.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the guardrail. Format: `projects/{project}/locations/{location}/apps/{app}/guardrails/{guardrail}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.guardrails.delete()`

Deletes the specified guardrail.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the guardrail, even if it is still referenced by app/agents. * If `force = false`, the deletion fails if any apps/agents still reference the guardrail. * If `force = true`, all existing references from apps/agents will be removed and the guardrail will be deleted. |
| `params.etag` | `string` | No | Optional. The current etag of the guardrail. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the guardrail, deletion will be blocked and an ABORTED error will be returned. |
| `params.name` | `string` | Yes | Required. The resource name of the guardrail to delete. |

### `projects.locations.apps.branches`

#### `projects.locations.apps.branches.get()`

Gets a Branch for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the branch resource to retrieve. Format: `projects/{project}/locations/{location}/apps/{app}/branches/{branch}` |

#### `projects.locations.apps.branches.create()`

Creates a Branch for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent resource where this branch will be created. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.branches.delete()`

Deletes a Branch for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the branch to delete. Format: `projects/{project}/locations/{location}/apps/{app}/branches/{branch}` |

#### `projects.locations.apps.branches.list()`

Lists Branches for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. A token identifying a page of results the server should return. Typically, this is the value of ListBranchesResponse.next_page_token returned from the previous call to `ListBranches` method. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. The server may return fewer results than requested. If unspecified, the server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The parent resource, which owns this collection of branches. Format: `projects/{project}/locations/{location}/apps/{app}` |

### `projects.locations.apps.evaluations`

#### `projects.locations.apps.evaluations.patch()`

Updates an evaluation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of this evaluation. Format: `projects/{project}/locations/{location}/apps/{app}/evaluations/{evaluation}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluations.uploadEvaluationAudio()`

Uploads audio for use in Golden Evaluations. Stores the audio in the Cloud Storage bucket defined in 'App.logging_settings.evaluation_audio_recording_config.gcs_bucket' and returns a transcript.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the Evaluation for which to upload the evaluation audio. Format: `projects/{project}/locations/{location}/apps/{app}/evaluations/{evaluation}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluations.create()`

Creates an evaluation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The app to create the evaluation for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.evaluationId` | `string` | No | Optional. The ID to use for the evaluation, which will become the final component of the evaluation's resource name. If not provided, a unique ID will be automatically assigned for the evaluation. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluations.get()`

Gets details of the specified evaluation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation to retrieve. |

#### `projects.locations.apps.evaluations.delete()`

Deletes an evaluation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the evaluation, even if it is still referenced by evaluation datasets. * If `force = false`, the deletion will fail if any datasets still reference the evaluation. * If `force = true`, all existing references from datasets will be removed and the evaluation will be deleted. |
| `params.etag` | `string` | No | Optional. The current etag of the evaluation. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the evaluation, deletion will be blocked and an ABORTED error will be returned. |
| `params.name` | `string` | Yes | Required. The resource name of the evaluation to delete. |

#### `projects.locations.apps.evaluations.list()`

Lists all evaluations in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.evaluationRunFilter` | `string` | No | Optional. Filter string for fields on the associated EvaluationRun resources. See https://google.aip.dev/160 for more details. Supported fields: create_time, initiated_by, app_version_display_name |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list EvaluationService.ListEvaluations call. |
| `params.evaluationFilter` | `string` | No | Optional. Filter to be applied on the evaluation when listing the evaluations. See https://google.aip.dev/160 for more details. Supported fields: evaluation_datasets |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list evaluations from. |
| `params.lastTenResults` | `boolean` | No | Optional. Whether to include the last 10 evaluation results for each evaluation in the response. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time", and "update_time" are supported. Time fields are ordered in descending order, and the name field is ordered in ascending order. If not included, "update_time" will be the default. See https://google.aip.dev/132#ordering for more details. |
| `params.filter` | `string` | No | Optional. Deprecated: Use evaluation_filter and evaluation_run_filter instead. |

#### `projects.locations.apps.evaluations.export()`

Exports evaluations.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to export evaluations from. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.evaluations.results`

#### `projects.locations.apps.evaluations.results.get()`

Gets details of the specified evaluation result.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation result to retrieve. |

#### `projects.locations.apps.evaluations.results.delete()`

Deletes an evaluation result.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation result to delete. |

#### `projects.locations.apps.evaluations.results.runEvaluationResultMetrics()`

Runs metrics on an existing evaluation result.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.evaluationResultId` | `string` | Yes | Required. The evaluation result to run metrics for. Format: `projects/{project}/locations/{location}/apps/{app}/evaluations/{evaluation}/results/{evaluation_result_id}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluations.results.export()`

Exports evaluations results.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the evaluation to export evaluation results from. Format: `projects/{project}/locations/{location}/apps/{app}/evaluations/{evaluation}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluations.results.list()`

Lists all evaluation results for a given evaluation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the evaluation to list evaluation results from. To filter by evaluation run, use `-` as the evaluation ID and specify the evaluation run ID in the filter. For example: `projects/{project}/locations/{location}/apps/{app}/evaluations/-` |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time", and "update_time" are supported. Time fields are ordered in descending order, and the name field is ordered in ascending order. If not included, "update_time" will be the default. See https://google.aip.dev/132#ordering for more details. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the evaluation results. See https://google.aip.dev/160 for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list EvaluationService.ListEvaluationResults call. |

### `projects.locations.apps.evaluationExpectations`

#### `projects.locations.apps.evaluationExpectations.delete()`

Deletes an evaluation expectation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.etag` | `string` | No | Optional. The current etag of the evaluation expectation. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the evaluation expectation, deletion will be blocked and an ABORTED error will be returned. |
| `params.name` | `string` | Yes | Required. The resource name of the evaluation expectation to delete. |

#### `projects.locations.apps.evaluationExpectations.get()`

Gets details of the specified evaluation expectation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation expectation to retrieve. |

#### `projects.locations.apps.evaluationExpectations.list()`

Lists all evaluation expectations in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list evaluation expectations from. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list EvaluationService.ListEvaluationExpectations call. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the evaluation expectations. See https://google.aip.dev/160 for more details. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time", and "update_time" are supported. Time fields are ordered in descending order, and the name field is ordered in ascending order. If not included, "update_time" will be the default. See https://google.aip.dev/132#ordering for more details. |

#### `projects.locations.apps.evaluationExpectations.create()`

Creates an evaluation expectation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The app to create the evaluation expectation for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.evaluationExpectationId` | `string` | No | Optional. The ID to use for the evaluation expectation, which will become the final component of the evaluation expectation's resource name. If not provided, a unique ID will be automatically assigned for the evaluation expectation. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluationExpectations.patch()`

Updates an evaluation expectation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of this evaluation expectation. Format: `projects/{project}/locations/{location}/apps/{app}/evaluationExpectations/{evaluation_expectation}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.toolsets`

#### `projects.locations.apps.toolsets.create()`

Creates a new toolset in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create a toolset in. |
| `params.toolsetId` | `string` | No | Optional. The ID to use for the toolset, which will become the final component of the toolset's resource name. If not provided, a unique ID will be automatically assigned for the toolset. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.toolsets.retrieveTools()`

Retrieve the list of tools included in the specified toolset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.toolset` | `string` | Yes | Required. The name of the toolset to retrieve the tools for. Format: `projects/{project}/locations/{location}/apps/{app}/toolsets/{toolset}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.toolsets.patch()`

Updates the specified toolset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the toolset. Format: `projects/{project}/locations/{location}/apps/{app}/toolsets/{toolset}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.toolsets.delete()`

Deletes the specified toolset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.etag` | `string` | No | Optional. The current etag of the toolset. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the toolset, deletion will be blocked and an ABORTED error will be returned. |
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the toolset, even if it is still referenced by app/agents. * If `force = false`, the deletion fails if any agents still reference the toolset. * If `force = true`, all existing references from agents will be removed and the toolset will be deleted. |
| `params.name` | `string` | Yes | Required. The resource name of the toolset to delete. |

#### `projects.locations.apps.toolsets.get()`

Gets details of the specified toolset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the toolset to retrieve. |

#### `projects.locations.apps.toolsets.list()`

Lists toolsets in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListToolsets call. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the toolsets. See https://google.aip.dev/160 for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list toolsets from. |

### `projects.locations.apps.tools`

#### `projects.locations.apps.tools.list()`

Lists tools in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list tools from. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListTools call. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the tools. Use "include_system_tools=true" to include system tools in the response. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.tools.get()`

Gets details of the specified tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the tool to retrieve. |

#### `projects.locations.apps.tools.create()`

Creates a new tool in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create a tool in. |
| `params.toolId` | `string` | No | Optional. The ID to use for the tool, which will become the final component of the tool's resource name. If not provided, a unique ID will be automatically assigned for the tool. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.tools.delete()`

Deletes the specified tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the tool to delete. |
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the tool, even if it is still referenced by agents/examples. * If `force = false`, the deletion will fail if any agents still reference the tool. * If `force = true`, all existing references from agents will be removed and the tool will be deleted. |
| `params.etag` | `string` | No | Optional. The current etag of the tool. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the tool, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.tools.patch()`

Updates the specified tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The resource name of the tool. Format: * `projects/{project}/locations/{location}/apps/{app}/tools/{tool}` for standalone tools. * `projects/{project}/locations/{location}/apps/{app}/toolsets/{toolset}/tools/{tool}` for tools retrieved from a toolset. These tools are dynamic and output-only; they cannot be referenced directly where a tool is expected. |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.evaluationDatasets`

#### `projects.locations.apps.evaluationDatasets.delete()`

Deletes an evaluation dataset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation dataset to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the evaluation dataset. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the evaluation dataset, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.evaluationDatasets.create()`

Creates an evaluation dataset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.evaluationDatasetId` | `string` | No | Optional. The ID to use for the evaluation dataset, which will become the final component of the evaluation dataset's resource name. If not provided, a unique ID will be automatically assigned for the evaluation. |
| `params.parent` | `string` | Yes | Required. The app to create the evaluation for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluationDatasets.list()`

Lists all evaluation datasets in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time", and "update_time" are supported. Time fields are ordered in descending order, and the name field is ordered in ascending order. If not included, "update_time" will be the default. See https://google.aip.dev/132#ordering for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list evaluation datasets from. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the evaluation datasets. See https://google.aip.dev/160 for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list EvaluationService.ListEvaluationDatasets call. |

#### `projects.locations.apps.evaluationDatasets.patch()`

Updates an evaluation dataset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of this evaluation dataset. Format: `projects/{project}/locations/{location}/apps/{app}/evaluationDatasets/{evaluationDataset}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluationDatasets.get()`

Gets details of the specified evaluation dataset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation dataset to retrieve. |

### `projects.locations.apps.scheduledEvaluationRuns`

#### `projects.locations.apps.scheduledEvaluationRuns.list()`

Lists all scheduled evaluation runs in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the scheduled evaluation runs. See https://google.aip.dev/160 for more details. Currently supports filtering by: * request.evaluations:evaluation_id * request.evaluation_dataset:evaluation_dataset_id |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Supported fields are: "name" (ascending), "create_time" (descending), "update_time" (descending), "next_scheduled_execution" (ascending), and "last_completed_run.create_time" (descending). If not included, "update_time" will be the default. See https://google.aip.dev/132#ordering for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list EvaluationService.ListScheduledEvaluationRuns call. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list scheduled evaluation runs from. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |

#### `projects.locations.apps.scheduledEvaluationRuns.patch()`

Updates a scheduled evaluation run.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.name` | `string` | Yes | Identifier. The unique identifier of the scheduled evaluation run config. Format: projects/{projectId}/locations/{locationId}/apps/{appId}/scheduledEvaluationRuns/{scheduledEvaluationRunId} |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.scheduledEvaluationRuns.create()`

Creates a scheduled evaluation run.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.scheduledEvaluationRunId` | `string` | No | Optional. The ID to use for the scheduled evaluation run, which will become the final component of the scheduled evaluation run's resource name. If not provided, a unique ID will be automatically assigned. |
| `params.parent` | `string` | Yes | Required. The app to create the scheduled evaluation run for. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.scheduledEvaluationRuns.delete()`

Deletes a scheduled evaluation run.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.etag` | `string` | No | Optional. The etag of the ScheduledEvaluationRun. If provided, it must match the server's etag. |
| `params.name` | `string` | Yes | Required. The resource name of the scheduled evaluation run to delete. |

#### `projects.locations.apps.scheduledEvaluationRuns.get()`

Gets details of the specified scheduled evaluation run.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the scheduled evaluation run to retrieve. |

### `projects.locations.apps.conversations`

#### `projects.locations.apps.conversations.delete()`

Deletes the specified conversation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.source` | `string` | No | Optional. Indicate the source of the conversation. If not set, Source.Live will be applied by default. |
| `params.name` | `string` | Yes | Required. The resource name of the conversation to delete. |

#### `projects.locations.apps.conversations.get()`

Gets details of the specified conversation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.source` | `string` | No | Optional. Indicate the source of the conversation. If not set, all source will be searched. |
| `params.name` | `string` | Yes | Required. The resource name of the conversation to retrieve. |

#### `projects.locations.apps.conversations.batchDelete()`

Batch deletes the specified conversations.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to delete conversations from. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.conversations.generateEvaluation()`

Creates a golden evaluation from a conversation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes | Required. The conversation to create the golden evaluation for. Format: `projects/{project}/locations/{location}/apps/{app}/conversations/{conversation}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.conversations.list()`

Lists conversations in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list conversations from. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListConversations call. |
| `params.sources` | `string` | No | Optional. Indicate the sources of the conversations. If not set, all available sources will be applied by default. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the conversations. See https://google.aip.dev/160 for more details. |
| `params.source` | `string` | No | Optional. Indicate the source of the conversation. If not set, Source.Live will be applied by default. Will be deprecated in favor of `sources` field. |

### `projects.locations.apps.deployments`

#### `projects.locations.apps.deployments.delete()`

Deletes the specified deployment.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the deployment to delete. Format: `projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}` |
| `params.etag` | `string` | No | Optional. The etag of the deployment. If an etag is provided and does not match the current etag of the deployment, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.deployments.get()`

Gets details of the specified deployment.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the deployment. Format: `projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}` |

#### `projects.locations.apps.deployments.create()`

Creates a new deployment in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent app. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.deploymentId` | `string` | No | Optional. The ID to use for the deployment, which will become the final component of the deployment's resource name. If not provided, a unique ID will be automatically assigned for the deployment. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.deployments.patch()`

Updates the specified deployment.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. The list of fields to update. |
| `params.name` | `string` | Yes | Identifier. The resource name of the deployment. Format: `projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.deployments.getExtendedAgentCard()`

Gets the extended agent card for the authenticated agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |

#### `projects.locations.apps.deployments.list()`

Lists deployments in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent app. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageToken` | `string` | No | Optional. A page token, received from a previous `ListDeployments` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListDeployments` must match the call that provided the page token. |
| `params.pageSize` | `integer` | No | Optional. The maximum number of deployments to return. The service may return fewer than this value. If unspecified, at most 50 deployments will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. |

### `projects.locations.apps.deployments.message`

#### `projects.locations.apps.deployments.message.stream()`

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.deployments.message.send()`

Sends a message to an agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.sessions`

#### `projects.locations.apps.sessions.generateChatToken()`

Generates a session scoped token for chat widget to authenticate with Session APIs.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The session name to generate the chat token for. Format: projects/{project}/locations/{location}/apps/{app}/sessions/{session} |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.sessions.runSession()`

Initiates a single-turn interaction with the CES agent within a session.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.session` | `string` | Yes | Required. The unique identifier of the session. Format: `projects/{project}/locations/{location}/apps/{app}/sessions/{session}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.sessions.streamRunSession()`

Initiates a single-turn interaction with the CES agent. Uses server-side streaming to deliver incremental results and partial responses as they are generated. By default, complete responses (e.g., messages from callbacks or full LLM responses) are sent to the client as soon as they are available. To enable streaming individual text chunks directly from the model, set enable_text_streaming to true.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.session` | `string` | Yes | Required. The unique identifier of the session. Format: `projects/{project}/locations/{location}/apps/{app}/sessions/{session}` |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.versions`

#### `projects.locations.apps.versions.list()`

Lists all app versions in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the app versions. See https://google.aip.dev/160 for more details. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListAppVersions call. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list app versions from. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |

#### `projects.locations.apps.versions.delete()`

Deletes the specified app version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app version to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the app version. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the app version, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.versions.patch()`

Updates the specified app version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the app version. Format: `projects/{project}/locations/{location}/apps/{app}/versions/{version}` |
| `params.updateMask` | `string` | No | Optional. The list of fields to update. If empty, fields `display_name` and `description` will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.versions.restore()`

Restores the specified app version. This will create a new app version from the current draft app and overwrite the current draft with the specified app version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app version to restore. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.versions.get()`

Gets details of the specified app version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app version to retrieve. |

#### `projects.locations.apps.versions.getExtendedAgentCard()`

Gets the extended agent card for the authenticated agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |

#### `projects.locations.apps.versions.create()`

Creates a new app version in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create an app version in. |
| `params.appVersionId` | `string` | No | Optional. The ID to use for the app version, which will become the final component of the app version's resource name. If not provided, a unique ID will be automatically assigned for the app version. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.versions.message`

#### `projects.locations.apps.versions.message.stream()`

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.versions.message.send()`

Sends a message to an agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.agents`

#### `projects.locations.apps.agents.list()`

Lists agents in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the agents. See https://google.aip.dev/160 for more details. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list agents from. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListAgents call. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |

#### `projects.locations.apps.agents.get()`

Gets details of the specified agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the agent to retrieve. |

#### `projects.locations.apps.agents.delete()`

Deletes the specified agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the agent to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the agent. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the agent, deletion will be blocked and an ABORTED error will be returned. |
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the agent, even if it is still referenced by other app/agents/examples. * If `force = false`, the deletion fails if other agents/examples reference it. * If `force = true`, delete the agent and remove it from all referencing apps/agents/examples. |

#### `projects.locations.apps.agents.create()`

Creates a new agent in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.agentId` | `string` | No | Optional. The ID to use for the agent, which will become the final component of the agent's resource name. If not provided, a unique ID will be automatically assigned for the agent. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to create an agent in. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.agents.patch()`

Updates the specified agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.name` | `string` | Yes | Identifier. The unique identifier of the agent. Format: `projects/{project}/locations/{location}/apps/{app}/agents/{agent}` |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.pullRequests`

#### `projects.locations.apps.pullRequests.list()`

Lists Pull Requests (PRs) for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. The server may return fewer results than requested. If unspecified, the server will pick an appropriate default. |
| `params.filter` | `string` | No | Optional. A filter to apply to the list. E.g. state=OPEN or state=CLOSED. |
| `params.pageToken` | `string` | No | Optional. A token identifying a page of results the server should return. Typically, this is the value of ListPullRequestsResponse.next_page_token returned from the previous call to `ListPullRequests` method. |
| `params.parent` | `string` | Yes | Required. The parent resource, which owns this collection of pull requests. Format: `projects/{project}/locations/{location}/apps/{app}` |

#### `projects.locations.apps.pullRequests.create()`

Creates a Pull Request (PR) for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent resource where this pull request will be created. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.pullRequests.patch()`

Updates a Pull Request (PR) for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the pull request. Format: `projects/{project}/locations/{location}/apps/{app}/pullRequests/{pull_request}` |
| `params.updateMask` | `string` | No | Optional. The list of fields to update. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.pullRequests.get()`

Gets a Pull Request (PR) for SCM integration.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the pull request resource to retrieve. Format: `projects/{project}/locations/{location}/apps/{app}/pullRequests/{pull_request}` |

### `projects.locations.apps.evaluationRuns`

#### `projects.locations.apps.evaluationRuns.list()`

Lists all evaluation runs in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time", and "update_time" are supported. Time fields are ordered in descending order, and the name field is ordered in ascending order. If not included, "update_time" will be the default. See https://google.aip.dev/132#ordering for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list evaluation runs from. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list EvaluationService.ListEvaluationRuns call. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the evaluation runs. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.evaluationRuns.delete()`

Deletes an evaluation run.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation run to delete. |

#### `projects.locations.apps.evaluationRuns.export()`

Exports evaluations runs.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to export evaluation runs from. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.evaluationRuns.get()`

Gets details of the specified evaluation run.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the evaluation run to retrieve. |