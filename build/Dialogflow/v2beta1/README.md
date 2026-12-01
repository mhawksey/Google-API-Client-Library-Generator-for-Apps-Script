# Dialogflow API - Apps Script Client Library

Auto-generated client library for using the **Dialogflow API (version: v2beta1)** in Google Apps Script.

## Metadata

- **Last Checked:** Tue, 01 Dec 2026 01:14:05 GMT
- **Last Modified:** Tue, 01 Dec 2026 01:14:05 GMT
- **Created:** Sun, 20 Jul 2025 16:31:24 GMT



---

## API Reference

### `projects`

#### `projects.getAgent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

#### `projects.setAgent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.deleteAgent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

### `projects.knowledgeBases`

#### `projects.knowledgeBases.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.knowledgeBases.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.knowledgeBases.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.knowledgeBases.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.force` | `boolean` | No |  |

#### `projects.knowledgeBases.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |

### `projects.knowledgeBases.documents`

#### `projects.knowledgeBases.documents.reload()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.knowledgeBases.documents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.knowledgeBases.documents.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.knowledgeBases.documents.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.importGcsCustomMetadata` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.knowledgeBases.documents.import()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.knowledgeBases.documents.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.knowledgeBases.documents.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.agent`

#### `projects.agent.import()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.train()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.getValidationResult()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |

#### `projects.agent.restore()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.updateFulfillment()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.search()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |

#### `projects.agent.export()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.getFulfillment()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.agent.versions`

#### `projects.agent.versions.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.versions.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.versions.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.agent.versions.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.versions.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.agent.environments`

#### `projects.agent.environments.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.environmentId` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

#### `projects.agent.environments.getHistory()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.agent.environments.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.allowLoadToDraftAndDiscardChanges` | `boolean` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.environments.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.agent.environments.users`

### `projects.agent.environments.users.sessions`

#### `projects.agent.environments.users.sessions.detectIntent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.session` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.users.sessions.deleteContexts()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

### `projects.agent.environments.users.sessions.contexts`

#### `projects.agent.environments.users.sessions.contexts.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.environments.users.sessions.contexts.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.users.sessions.contexts.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.users.sessions.contexts.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.environments.users.sessions.contexts.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

### `projects.agent.environments.users.sessions.entityTypes`

#### `projects.agent.environments.users.sessions.entityTypes.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.environments.users.sessions.entityTypes.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.environments.users.sessions.entityTypes.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.users.sessions.entityTypes.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.environments.users.sessions.entityTypes.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |

### `projects.agent.environments.intents`

#### `projects.agent.environments.intents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |
| `params.intentView` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

### `projects.agent.knowledgeBases`

#### `projects.agent.knowledgeBases.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.knowledgeBases.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |

#### `projects.agent.knowledgeBases.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.knowledgeBases.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.force` | `boolean` | No |  |

#### `projects.agent.knowledgeBases.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.agent.knowledgeBases.documents`

#### `projects.agent.knowledgeBases.documents.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.knowledgeBases.documents.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.knowledgeBases.documents.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.knowledgeBases.documents.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.importGcsCustomMetadata` | `boolean` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.knowledgeBases.documents.reload()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.knowledgeBases.documents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |

### `projects.agent.intents`

#### `projects.agent.intents.batchDelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.intents.batchUpdate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.intents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.languageCode` | `string` | No |  |
| `params.intentView` | `string` | No |  |

#### `projects.agent.intents.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.intents.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.intentView` | `string` | No |  |
| `params.languageCode` | `string` | No |  |

#### `projects.agent.intents.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.intentView` | `string` | No |  |
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.intents.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.languageCode` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.intentView` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.agent.sessions`

#### `projects.agent.sessions.deleteContexts()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

#### `projects.agent.sessions.detectIntent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.session` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.agent.sessions.contexts`

#### `projects.agent.sessions.contexts.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.sessions.contexts.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.sessions.contexts.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |

#### `projects.agent.sessions.contexts.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.sessions.contexts.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.agent.sessions.entityTypes`

#### `projects.agent.sessions.entityTypes.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.sessions.entityTypes.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.sessions.entityTypes.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.sessions.entityTypes.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.sessions.entityTypes.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

### `projects.agent.entityTypes`

#### `projects.agent.entityTypes.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.entityTypes.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.languageCode` | `string` | No |  |
| `params.name` | `string` | Yes |  |

#### `projects.agent.entityTypes.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.languageCode` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.agent.entityTypes.batchDelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.entityTypes.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.agent.entityTypes.batchUpdate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.entityTypes.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.languageCode` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.agent.entityTypes.entities`

#### `projects.agent.entityTypes.entities.batchCreate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.entityTypes.entities.batchDelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.agent.entityTypes.entities.batchUpdate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.operations`

#### `projects.operations.cancel()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.operations.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.operations.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.returnPartialSuccess` | `boolean` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

### `projects.locations`

#### `projects.locations.getAgent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

#### `projects.locations.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.filter` | `string` | No |  |
| `params.extraLocationTypes` | `string` | No |  |

#### `projects.locations.deleteAgent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

#### `projects.locations.setAgent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.getEncryptionSpec()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.statelessSuggestion`

#### `projects.locations.statelessSuggestion.generate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.suggestions`

#### `projects.locations.suggestions.generateStatelessSummary()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.suggestions.searchKnowledge()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.encryptionSpec`

#### `projects.locations.encryptionSpec.initialize()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.operations`

#### `projects.locations.operations.cancel()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.operations.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.operations.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.returnPartialSuccess` | `boolean` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

### `projects.locations.knowledgeBases`

#### `projects.locations.knowledgeBases.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.knowledgeBases.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.force` | `boolean` | No |  |

#### `projects.locations.knowledgeBases.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.knowledgeBases.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.knowledgeBases.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |

### `projects.locations.knowledgeBases.documents`

#### `projects.locations.knowledgeBases.documents.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.knowledgeBases.documents.import()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.knowledgeBases.documents.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.importGcsCustomMetadata` | `boolean` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.knowledgeBases.documents.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.knowledgeBases.documents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.knowledgeBases.documents.reload()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.knowledgeBases.documents.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.generators`

#### `projects.locations.generators.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.generators.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.generators.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.generators.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.generatorId` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.generators.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.generators.evaluations`

#### `projects.locations.generators.evaluations.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.generators.evaluations.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.generators.evaluations.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.generators.evaluations.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

### `projects.locations.conversations`

#### `projects.locations.conversations.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.conversations.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.conversations.complete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.ingestContextReferences()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversationId` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.conversations.suggestions`

#### `projects.locations.conversations.suggestions.generate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.suggestions.searchKnowledge()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.suggestions.suggestConversationSummary()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.conversations.messages`

#### `projects.locations.conversations.messages.batchCreate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.messages.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |

### `projects.locations.conversations.participants`

#### `projects.locations.conversations.participants.analyzeContent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.participant` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.participants.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.participants.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.conversations.participants.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.conversations.participants.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.conversations.participants.suggestions`

#### `projects.locations.conversations.participants.suggestions.suggestArticles()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.participants.suggestions.suggestKnowledgeAssist()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.participants.suggestions.suggestFaqAnswers()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversations.participants.suggestions.suggestSmartReplies()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.sipTrunks`

#### `projects.locations.sipTrunks.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.sipTrunks.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.sipTrunks.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.sipTrunks.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

#### `projects.locations.sipTrunks.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.answerRecords`

#### `projects.locations.answerRecords.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.answerRecords.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.answerRecords.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.conversationProfiles`

#### `projects.locations.conversationProfiles.clearSuggestionFeatureConfig()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversationProfile` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversationProfiles.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.conversationProfiles.setSuggestionFeatureConfig()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversationProfile` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversationProfiles.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.conversationProfiles.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.conversationProfiles.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.conversationProfiles.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.tools`

#### `projects.locations.tools.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

#### `projects.locations.tools.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.tools.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.tools.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.tools.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.toolId` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.companionAgents`

#### `projects.locations.companionAgents.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.companionAgents.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.companionAgentId` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.companionAgents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |

#### `projects.locations.companionAgents.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.companionAgents.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.agent`

#### `projects.locations.agent.train()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.search()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

#### `projects.locations.agent.export()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.import()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.getValidationResult()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.languageCode` | `string` | No |  |
| `params.parent` | `string` | Yes |  |

#### `projects.locations.agent.updateFulfillment()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.restore()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.getFulfillment()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.agent.environments`

#### `projects.locations.agent.environments.getHistory()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |

#### `projects.locations.agent.environments.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.environments.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.environmentId` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.allowLoadToDraftAndDiscardChanges` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.agent.environments.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.agent.environments.intents`

#### `projects.locations.agent.environments.intents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.languageCode` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.intentView` | `string` | No |  |

### `projects.locations.agent.environments.users`

### `projects.locations.agent.environments.users.sessions`

#### `projects.locations.agent.environments.users.sessions.detectIntent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.session` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.users.sessions.deleteContexts()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

### `projects.locations.agent.environments.users.sessions.contexts`

#### `projects.locations.agent.environments.users.sessions.contexts.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.users.sessions.contexts.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.environments.users.sessions.contexts.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.users.sessions.contexts.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

#### `projects.locations.agent.environments.users.sessions.contexts.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.agent.environments.users.sessions.entityTypes`

#### `projects.locations.agent.environments.users.sessions.entityTypes.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.environments.users.sessions.entityTypes.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.agent.environments.users.sessions.entityTypes.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.users.sessions.entityTypes.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.environments.users.sessions.entityTypes.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.agent.sessions`

#### `projects.locations.agent.sessions.detectIntent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.session` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.sessions.deleteContexts()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |

### `projects.locations.agent.sessions.entityTypes`

#### `projects.locations.agent.sessions.entityTypes.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.sessions.entityTypes.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.sessions.entityTypes.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.sessions.entityTypes.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.sessions.entityTypes.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

### `projects.locations.agent.sessions.contexts`

#### `projects.locations.agent.sessions.contexts.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.sessions.contexts.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

#### `projects.locations.agent.sessions.contexts.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.sessions.contexts.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.sessions.contexts.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.agent.intents`

#### `projects.locations.agent.intents.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.intentView` | `string` | No |  |
| `params.languageCode` | `string` | No |  |

#### `projects.locations.agent.intents.batchUpdate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.intents.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |
| `params.intentView` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.intents.batchDelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.intents.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.languageCode` | `string` | No |  |
| `params.intentView` | `string` | No |  |
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.intents.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.intents.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.intentView` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.languageCode` | `string` | No |  |

### `projects.locations.agent.entityTypes`

#### `projects.locations.agent.entityTypes.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.languageCode` | `string` | No |  |
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.entityTypes.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.entityTypes.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.languageCode` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.entityTypes.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.entityTypes.batchUpdate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.entityTypes.batchDelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.entityTypes.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.languageCode` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |

### `projects.locations.agent.entityTypes.entities`

#### `projects.locations.agent.entityTypes.entities.batchDelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.entityTypes.entities.batchUpdate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.entityTypes.entities.batchCreate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.locations.agent.versions`

#### `projects.locations.agent.versions.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.agent.versions.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.versions.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.locations.agent.versions.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.agent.versions.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.locations.phoneNumbers`

#### `projects.locations.phoneNumbers.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.showDeleted` | `boolean` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

#### `projects.locations.phoneNumbers.undelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.locations.phoneNumbers.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.locations.phoneNumbers.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.conversations`

#### `projects.conversations.complete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversationId` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |

#### `projects.conversations.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.conversations.participants`

#### `projects.conversations.participants.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.analyzeContent()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.participant` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |

#### `projects.conversations.participants.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `projects.conversations.participants.suggestions`

#### `projects.conversations.participants.suggestions.suggestFaqAnswers()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.suggestions.suggestArticles()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.suggestions.suggestKnowledgeAssist()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.suggestions.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

#### `projects.conversations.participants.suggestions.suggestSmartReplies()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.participants.suggestions.compile()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.conversations.suggestions`

#### `projects.conversations.suggestions.generate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.suggestions.searchKnowledge()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversations.suggestions.suggestConversationSummary()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversation` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.conversations.messages`

#### `projects.conversations.messages.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |

#### `projects.conversations.messages.batchCreate()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.answerRecords`

#### `projects.answerRecords.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.answerRecords.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.answerRecords.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

### `projects.suggestions`

#### `projects.suggestions.generateStatelessSummary()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.suggestions.searchKnowledge()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.conversationProfiles`

#### `projects.conversationProfiles.setSuggestionFeatureConfig()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversationProfile` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversationProfiles.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversationProfiles.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.conversationProfiles.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

#### `projects.conversationProfiles.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.conversationProfiles.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.conversationProfiles.clearSuggestionFeatureConfig()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.conversationProfile` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `projects.generators`

#### `projects.generators.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.generatorId` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.generators.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |

### `projects.phoneNumbers`

#### `projects.phoneNumbers.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `projects.phoneNumbers.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.showDeleted` | `boolean` | No |  |

#### `projects.phoneNumbers.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `projects.phoneNumbers.undelete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |