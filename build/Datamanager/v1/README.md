# Data Manager API - Apps Script Client Library

Auto-generated client library for using the **Data Manager API (version: v1)** in Google Apps Script.

## Metadata

- **Last Checked:** Tue, 01 Dec 2026 01:06:11 GMT
- **Last Modified:** Tue, 01 Dec 2026 01:06:11 GMT
- **Created:** Sat, 01 Nov 2025 00:35:17 GMT



---

## API Reference

### `accountTypes`

### `accountTypes.accounts`

### `accountTypes.accounts.userListGlobalLicenses`

#### `accountTypes.accounts.userListGlobalLicenses.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |
| `params.filter` | `string` | No |  |

#### `accountTypes.accounts.userListGlobalLicenses.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `accountTypes.accounts.userListGlobalLicenses.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `accountTypes.accounts.userListGlobalLicenses.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `accountTypes.accounts.userListGlobalLicenses.userListGlobalLicenseCustomerInfos`

#### `accountTypes.accounts.userListGlobalLicenses.userListGlobalLicenseCustomerInfos.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

### `accountTypes.accounts.insights`

#### `accountTypes.accounts.insights.retrieve()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `accountTypes.accounts.userLists`

#### `accountTypes.accounts.userLists.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.validateOnly` | `boolean` | No |  |
| `params.name` | `string` | Yes |  |

#### `accountTypes.accounts.userLists.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No |  |
| `params.name` | `string` | Yes |  |
| `params.validateOnly` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `accountTypes.accounts.userLists.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageToken` | `string` | No |  |

#### `accountTypes.accounts.userLists.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.validateOnly` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `accountTypes.accounts.userLists.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `accountTypes.accounts.userListDirectLicenses`

#### `accountTypes.accounts.userListDirectLicenses.list()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.filter` | `string` | No |  |
| `params.parent` | `string` | Yes |  |

#### `accountTypes.accounts.userListDirectLicenses.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `accountTypes.accounts.userListDirectLicenses.patch()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |
| `params.updateMask` | `string` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `accountTypes.accounts.userListDirectLicenses.get()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

### `accountTypes.accounts.reports`

#### `accountTypes.accounts.reports.retrievePartnerMatchReport()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.currencyCode` | `string` | No |  |
| `params.filter` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.endDate` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.startDate` | `string` | No |  |
| `params.pageSize` | `integer` | No |  |

### `accountTypes.accounts.partnerLinks`

#### `accountTypes.accounts.partnerLinks.delete()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes |  |

#### `accountTypes.accounts.partnerLinks.create()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `accountTypes.accounts.partnerLinks.search()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.filter` | `string` | No |  |
| `params.parent` | `string` | Yes |  |
| `params.pageSize` | `integer` | No |  |
| `params.pageToken` | `string` | No |  |

### `audienceMembers`

#### `audienceMembers.remove()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |

#### `audienceMembers.removeAll()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |

#### `audienceMembers.ingest()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |

### `requestStatus`

#### `requestStatus.retrieve()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestId` | `string` | No |  |

### `adEvents`

#### `adEvents.ingest()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |

### `users`

#### `users.ingest()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |

#### `users.remove()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |

### `events`

#### `events.ingest()`
| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.requestBody` | `object` | Yes | The request body. |