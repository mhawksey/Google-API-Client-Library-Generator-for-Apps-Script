# Web Content Publisher API - Apps Script Client Library

Auto-generated client library for using the **Web Content Publisher API (version: v1)** in Google Apps Script.

## Metadata

- **Last Checked:** Tue, 01 Dec 2026 02:19:48 GMT
- **Last Modified:** Tue, 01 Dec 2026 02:19:48 GMT
- **Created:** Mon, 01 Jun 2026 00:24:53 GMT



---

## API Reference

### `organizations`

### `organizations.publications`

#### `organizations.publications.patch()`

Updates a publication.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.updateMask` | `string` | No | Optional. The list of fields to update. |
| `params.name` | `string` | Yes | Identifier. The resource name of the publication. Format: organizations/{organization}/publications/{publication} |
| `params.requestBody` | `object` | Yes | The request body. |

#### `organizations.publications.create()`

Creates a publication.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent resource where this publication will be created. Format: `organizations/{organization}`. |
| `params.publicationId` | `string` | No | Optional. The unique identifier of the publication to create. If not specified, the server will generate a random publication ID. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `organizations.publications.getSurveyQuestionCatalog()`

Retrieves the catalog of predefined survey questions and answer choices available for a publication.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the survey question catalog to retrieve. Format: `organizations/{organization}/publications/{publication}/surveyQuestionCatalog`. |
| `params.languageCode` | `string` | No | Optional. The BCP-47 language code (e.g., "en-US", "es-419") to override the publication's configured primary language. |

#### `organizations.publications.get()`

Gets a publication.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the publication to retrieve. Format: `organizations/{organization}/publications/{publication}`. |

#### `organizations.publications.list()`

Lists publications.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent organization whose publications to list, or "organizations/-" for all organizations a user has access to. Format: `organizations/{organization}`. |
| `params.pageToken` | `string` | No | Optional. A page token, received from a previous `ListPublications` call, to retrieve the next page. |
| `params.filter` | `string` | No | Optional. A filter expression to filter the publications returned. |
| `params.pageSize` | `integer` | No | Optional. The maximum number of publications to return. The service may return fewer than this value. If unspecified, at most 50 publications will be returned. |

### `organizations.publications.ctas`

#### `organizations.publications.ctas.patch()`

Updates a CTA.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The resource name of the Cta. Format: organizations/{organization}/publications/{publication}/ctas/{cta} |
| `params.updateMask` | `string` | No | Optional. The list of fields to update. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `organizations.publications.ctas.create()`

Creates a CTA.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.parent` | `string` | Yes | Required. The parent publication resource where this CTA will be created. Format: `organizations/{organization}/publications/{publication}`. |
| `params.ctaId` | `string` | No | Optional. The unique identifier of the CTA to create. If not specified, the server will generate a random CTA ID. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `organizations.publications.ctas.list()`

Lists CTAs.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. A page token, received from a previous `ListCtas` call, to retrieve the next page. |
| `params.pageSize` | `integer` | No | Optional. The maximum number of CTAs to return. The service may return fewer than this value. If unspecified, at most 50 CTAs will be returned. |
| `params.parent` | `string` | Yes | Required. The parent publication resource whose CTAs to list. Format: `organizations/{organization}/publications/{publication}`. |

#### `organizations.publications.ctas.get()`

Gets a CTA.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the CTA to retrieve. Format: `organizations/{organization}/publications/{publication}/ctas/{cta}`. |

### `users`

#### `users.generatePlatformSiteTokens()`

Returns user tokens mapped to their canonical domains for all publications the authenticated user is entitled to.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the user to generate tokens for. Format: users/{user} |
| `params.requestBody` | `object` | Yes | The request body. |

### `publications`

#### `publications.checkFreeAccess()`

Checks if a user is eligible for free article access.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The resource name of the publication. Format: publications/{publication} |
| `params.uri` | `string` | No | Required. The URI of the content. |
| `params.httpReferrer` | `string` | No | Required. The HTTP referrer. |

#### `publications.checkProgramAccess()`

Checks if a reader has active program access.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.swgUserToken` | `string` | No | Required. The encrypted site token string received from the Chrome HTTP header. |
| `params.canonicalUrl` | `string` | No | Required. The canonical `https://` URL of the article being accessed, matching the `` element on the rendered page. When calling the REST `GET` endpoint directly without a client library, callers must percent-encode the `canonicalUrl` query parameter; the service URL-decodes it automatically. |
| `params.productId` | `string` | No | Required. The specific product ID being accessed. |
| `params.name` | `string` | Yes | Required. The resource name of the publication. Format: publications/{publication} |