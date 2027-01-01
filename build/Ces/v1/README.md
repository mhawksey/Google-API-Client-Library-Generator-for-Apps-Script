# Gemini Enterprise for Customer Experience API - Apps Script Client Library

Auto-generated client library for using the **Gemini Enterprise for Customer Experience API (version: v1)** in Google Apps Script.

## Metadata

- **Last Checked:** Fri, 01 Jan 2027 00:43:28 GMT
- **Last Modified:** Fri, 01 Jan 2027 00:43:28 GMT
- **Created:** Sun, 01 Mar 2026 00:25:12 GMT



---

## API Reference

### `projects`

### `projects.locations`

#### `projects.locations.list()`

Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field:

* **Global locations**: If `name` is empty, the method lists the public locations available to all projects.

* **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.extraLocationTypes` | `string` | No | Optional. Do not use this field unless explicitly documented otherwise. This is primarily for internal usage. |
| `params.name` | `string` | Yes | The resource that owns the locations collection, if applicable. |
| `params.filter` | `string` | No | A filter to narrow down results to a preferred subset. The filtering language accepts strings like `"displayName=tokyo"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160). |
| `params.pageSize` | `integer` | No | The maximum number of results to return. If not set, the service selects a default. |
| `params.pageToken` | `string` | No | A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page. |

#### `projects.locations.get()`

Gets information about a location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Resource name for the location. |

### `projects.locations.operations`

#### `projects.locations.operations.get()`

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | The name of the operation resource. |

#### `projects.locations.operations.list()`

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No | The standard list filter. |
| `params.name` | `string` | Yes | The name of the operation's parent resource. |
| `params.pageToken` | `string` | No | The standard list page token. |
| `params.pageSize` | `integer` | No | The standard list page size. |
| `params.returnPartialSuccess` | `boolean` | No | When set to `true`, operations that are reachable are returned as normal, and those that are unreachable are returned in the ListOperationsResponse.unreachable field. This can only be `true` when reading across collections. For example, when `parent` is set to `"projects/example/locations/-"`. This field is not supported by default and will result in an `UNIMPLEMENTED` error if set unless explicitly documented otherwise in service or product specific documentation. |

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

### `projects.locations.apps`

#### `projects.locations.apps.get()`

Gets details of the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to retrieve. |

#### `projects.locations.apps.delete()`

Deletes the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.etag` | `string` | No | Optional. The current etag of the app. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the app, deletion will be blocked and an ABORTED error will be returned. |
| `params.name` | `string` | Yes | Required. The resource name of the app to delete. |

#### `projects.locations.apps.create()`

Creates a new app in the given project and location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.appId` | `string` | No | Optional. The ID to use for the app, which will become the final component of the app's resource name. If not provided, a unique ID will be automatically assigned for the app. |
| `params.parent` | `string` | Yes | Required. The resource name of the location to create an app in. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.importApp()`

Imports the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent resource name with the location of the app to import. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.generateOnboardingSuggestions()`

Generates personalized onboarding suggestions for the Arc zero state: classifies the requesting user (new / exploring / returning) from their assistant-session history in the app and returns suggestion chips (resume a session, continue work, or start something new) to render before any message is sent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The app whose zero state is being rendered. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.executeTool()`

Executes the given tool with the given arguments.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app which the tool/toolset belongs to. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.list()`

Lists apps in the given project and location.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListApps call. |
| `params.parent` | `string` | Yes | Required. The resource name of the location to list apps from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the apps. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.getExtendedAgentCard()`

Gets the extended agent card for the authenticated agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |

#### `projects.locations.apps.patch()`

Updates the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the app. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.retrieveToolSchema()`

Retrieve the schema of the given tool. The schema is computed on the fly for the given instance of the tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app which the tool/toolset belongs to. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.exportApp()`

Exports the specified app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app to export. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.deployments`

#### `projects.locations.apps.deployments.list()`

Lists deployments in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent app. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.pageSize` | `integer` | No | Optional. The maximum number of deployments to return. The service may return fewer than this value. If unspecified, at most 50 deployments will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageToken` | `string` | No | Optional. A page token, received from a previous `ListDeployments` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListDeployments` must match the call that provided the page token. |

#### `projects.locations.apps.deployments.patch()`

Updates the specified deployment.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The resource name of the deployment. Format: `projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}` |
| `params.updateMask` | `string` | No | Optional. The list of fields to update. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.deployments.get()`

Gets details of the specified deployment.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the deployment. Format: `projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}` |

#### `projects.locations.apps.deployments.getExtendedAgentCard()`

Gets the extended agent card for the authenticated agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |

#### `projects.locations.apps.deployments.delete()`

Deletes the specified deployment.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.etag` | `string` | No | Optional. The etag of the deployment. If an etag is provided and does not match the current etag of the deployment, deletion will be blocked and an ABORTED error will be returned. |
| `params.name` | `string` | Yes | Required. The name of the deployment to delete. Format: `projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}` |

#### `projects.locations.apps.deployments.create()`

Creates a new deployment in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent app. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.deploymentId` | `string` | No | Optional. The ID to use for the deployment, which will become the final component of the deployment's resource name. If not provided, a unique ID will be automatically assigned for the deployment. |
| `params.requestBody` | `object` | Yes | The request body. |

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

### `projects.locations.apps.toolsets`

#### `projects.locations.apps.toolsets.create()`

Creates a new toolset in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create a toolset in. |
| `params.toolsetId` | `string` | No | Optional. The ID to use for the toolset, which will become the final component of the toolset's resource name. If not provided, a unique ID will be automatically assigned for the toolset. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.toolsets.delete()`

Deletes the specified toolset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the toolset to delete. |
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the toolset, even if it is still referenced by app/agents. * If `force = false`, the deletion fails if any agents still reference the toolset. * If `force = true`, all existing references from agents will be removed and the toolset will be deleted. |
| `params.etag` | `string` | No | Optional. The current etag of the toolset. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the toolset, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.toolsets.list()`

Lists toolsets in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListToolsets call. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list toolsets from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the toolsets. See https://google.aip.dev/160 for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |

#### `projects.locations.apps.toolsets.get()`

Gets details of the specified toolset.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the toolset to retrieve. |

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

### `projects.locations.apps.tools`

#### `projects.locations.apps.tools.patch()`

Updates the specified tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.name` | `string` | Yes | Identifier. The resource name of the tool. Format: * `projects/{project}/locations/{location}/apps/{app}/tools/{tool}` for standalone tools. * `projects/{project}/locations/{location}/apps/{app}/toolsets/{toolset}/tools/{tool}` for tools retrieved from a toolset. These tools are dynamic and output-only; they cannot be referenced directly where a tool is expected. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.tools.delete()`

Deletes the specified tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the tool, even if it is still referenced by agents/examples. * If `force = false`, the deletion will fail if any agents still reference the tool. * If `force = true`, all existing references from agents will be removed and the tool will be deleted. |
| `params.name` | `string` | Yes | Required. The resource name of the tool to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the tool. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the tool, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.tools.create()`

Creates a new tool in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.toolId` | `string` | No | Optional. The ID to use for the tool, which will become the final component of the tool's resource name. If not provided, a unique ID will be automatically assigned for the tool. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to create a tool in. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.tools.get()`

Gets details of the specified tool.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the tool to retrieve. |

#### `projects.locations.apps.tools.list()`

Lists tools in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list tools from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the tools. Use "include_system_tools=true" to include system tools in the response. See https://google.aip.dev/160 for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListTools call. |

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

### `projects.locations.apps.examples`

#### `projects.locations.apps.examples.list()`

Lists examples in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list examples from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the examples. See https://google.aip.dev/160 for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListExamples call. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |

#### `projects.locations.apps.examples.patch()`

Updates the specified example.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The unique identifier of the example. Format: `projects/{project}/locations/{location}/apps/{app}/examples/{example}` |
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.examples.get()`

Gets details of the specified example.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the example to retrieve. |

#### `projects.locations.apps.examples.delete()`

Deletes the specified example.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the example to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the example. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the example, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.examples.create()`

Creates a new example in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.exampleId` | `string` | No | Optional. The ID to use for the example, which will become the final component of the example's resource name. If not provided, a unique ID will be automatically assigned for the example. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to create an example in. |
| `params.requestBody` | `object` | Yes | The request body. |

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

### `projects.locations.apps.versions`

#### `projects.locations.apps.versions.patch()`

Updates the specified app version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. The list of fields to update. If empty, fields `display_name` and `description` will be updated. |
| `params.name` | `string` | Yes | Identifier. The unique identifier of the app version. Format: `projects/{project}/locations/{location}/apps/{app}/versions/{version}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.versions.delete()`

Deletes the specified app version.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the app version to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the app version. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the app version, deletion will be blocked and an ABORTED error will be returned. |

#### `projects.locations.apps.versions.create()`

Creates a new app version in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to create an app version in. |
| `params.appVersionId` | `string` | No | Optional. The ID to use for the app version, which will become the final component of the app version's resource name. If not provided, a unique ID will be automatically assigned for the app version. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.versions.list()`

Lists all app versions in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListAppVersions call. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list app versions from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the app versions. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.versions.getExtendedAgentCard()`

Gets the extended agent card for the authenticated agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |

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

### `projects.locations.apps.versions.message`

#### `projects.locations.apps.versions.message.send()`

Sends a message to an agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.versions.message.stream()`

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.tenant` | `string` | Yes | Optional. Opaque routing identifier. Must match the `tenant` value from the selected `AgentInterface` in the Agent Card when that field is set. |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.guardrails`

#### `projects.locations.apps.guardrails.list()`

Lists guardrails in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListGuardrails call. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list guardrails from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the guardrails. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.guardrails.create()`

Creates a new guardrail in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.guardrailId` | `string` | No | Optional. The ID to use for the guardrail, which will become the final component of the guardrail's resource name. If not provided, a unique ID will be automatically assigned for the guardrail. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to create a guardrail in. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.guardrails.get()`

Gets details of the specified guardrail.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the guardrail to retrieve. |

#### `projects.locations.apps.guardrails.delete()`

Deletes the specified guardrail.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the guardrail to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the guardrail. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the guardrail, deletion will be blocked and an ABORTED error will be returned. |
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the guardrail, even if it is still referenced by app/agents. * If `force = false`, the deletion fails if any apps/agents still reference the guardrail. * If `force = true`, all existing references from apps/agents will be removed and the guardrail will be deleted. |

#### `projects.locations.apps.guardrails.patch()`

Updates the specified guardrail.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. Field mask is used to control which fields get updated. If the mask is not present, all fields will be updated. |
| `params.name` | `string` | Yes | Identifier. The unique identifier of the guardrail. Format: `projects/{project}/locations/{location}/apps/{app}/guardrails/{guardrail}` |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.apps.agents`

#### `projects.locations.apps.agents.delete()`

Deletes the specified agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the agent to delete. |
| `params.etag` | `string` | No | Optional. The current etag of the agent. If an etag is not provided, the deletion will overwrite any concurrent changes. If an etag is provided and does not match the current etag of the agent, deletion will be blocked and an ABORTED error will be returned. |
| `params.force` | `boolean` | No | Optional. Indicates whether to forcefully delete the agent, even if it is still referenced by other app/agents/examples. * If `force = false`, the deletion fails if other agents/examples reference it. * If `force = true`, delete the agent and remove it from all referencing apps/agents/examples. |

#### `projects.locations.apps.agents.get()`

Gets details of the specified agent.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the agent to retrieve. |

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

#### `projects.locations.apps.agents.list()`

Lists agents in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list agents from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the agents. See https://google.aip.dev/160 for more details. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListAgents call. |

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
| `params.view` | `string` | No | Optional. Specifies whether response should include all fields or just the metadata. |
| `params.orderBy` | `string` | No | Optional. Field to sort by. Only "name" and "create_time" is supported. See https://google.aip.dev/132#ordering for more details. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list changelogs from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the changelogs. See https://google.aip.dev/160 for more details. The filter string can be used to filter by `action`, `resource_type`, `resource_name`, `author`, and `create_time`. The `:` comparator can be used for case-insensitive partial matching on string fields, while `=` performs an exact case-sensitive match. Examples: * `action:update` (case-insensitive partial match) * `action="Create"` (case-sensitive exact match) * `resource_type:agent` * `resource_name:my-agent` * `author:me@example.com` * `create_time > "2025-01-01T00:00:00Z"` * `create_time <= "2025-01-01T00:00:00Z" AND resource_type:tool` |
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListChangelogs call. |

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

### `projects.locations.apps.conversations`

#### `projects.locations.apps.conversations.batchDelete()`

Batch deletes the specified conversations.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The resource name of the app to delete conversations from. Format: `projects/{project}/locations/{location}/apps/{app}` |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.apps.conversations.get()`

Gets details of the specified conversation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.source` | `string` | No | Optional. Indicate the source of the conversation. If not set, all source will be searched. |
| `params.name` | `string` | Yes | Required. The resource name of the conversation to retrieve. |

#### `projects.locations.apps.conversations.list()`

Lists conversations in the given app.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No | Optional. Requested page size. Server may return fewer items than requested. If unspecified, server will pick an appropriate default. |
| `params.pageToken` | `string` | No | Optional. The next_page_token value returned from a previous list AgentService.ListConversations call. |
| `params.source` | `string` | No | Optional. Indicate the source of the conversation. If not set, Source.Live will be applied by default. Will be deprecated in favor of `sources` field. |
| `params.sources` | `string` | No | Optional. Indicate the sources of the conversations. If not set, all available sources will be applied by default. |
| `params.parent` | `string` | Yes | Required. The resource name of the app to list conversations from. |
| `params.filter` | `string` | No | Optional. Filter to be applied when listing the conversations. See https://google.aip.dev/160 for more details. |

#### `projects.locations.apps.conversations.delete()`

Deletes the specified conversation.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the conversation to delete. |
| `params.source` | `string` | No | Optional. Indicate the source of the conversation. If not set, Source.Live will be applied by default. |