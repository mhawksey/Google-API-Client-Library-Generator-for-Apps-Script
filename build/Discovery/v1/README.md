# API Discovery Service - Apps Script Client Library

Auto-generated client library for using the **API Discovery Service (version: v1)** in Google Apps Script.

## Metadata

- **Last Checked:** Tue, 01 Dec 2026 01:14:27 GMT
- **Last Modified:** Sun, 15 Nov 2026 16:08:50 GMT
- **Created:** Sun, 20 Jul 2025 16:31:40 GMT



---

## API Reference

### `apis`

#### `apis.list()`

Retrieve the list of APIs supported at this endpoint.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | No | Only include APIs with the given name. |
| `params.preferred` | `boolean` | No | Return only the preferred version of an API. |

#### `apis.getRest()`

Retrieve the description of a particular version of an api.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.version` | `string` | Yes | The version of the API. |
| `params.api` | `string` | Yes | The name of the API. |