# Business Profile Reviews API - Apps Script Client Library

Auto-generated client library for using the **Business Profile Reviews API (version: v1alpha)** in Google Apps Script.

## Metadata

- **Last Checked:** Fri, 01 Jan 2027 00:42:43 GMT
- **Last Modified:** Fri, 01 Jan 2027 00:42:43 GMT
- **Created:** Fri, 01 Jan 2027 00:42:43 GMT



---

## API Reference

### `locations`

#### `locations.searchReviews()`

Returns paginated list of reviews for multiple locations across an account.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No | Optional. If specified, it fetches the next page of reviews. |
| `params.pageSize` | `integer` | No | Optional. How many reviews to fetch per page. The default value is 50. |
| `params.orderBy` | `string` | No | Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time` (i.e. ascending order) is not supported. |
| `params.locationNames` | `string` | No | Required. A collection of locations to fetch reviews for, specified by their names. |
| `params.account` | `string` | No | Required. The name of the account from which to retrieve a list of reviews across multiple locations. |

#### `locations.getReviewSummary()`

Returns the review summary for the specified location. For a location that is not verified, the summary has an average rating and a review count of 0.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the review summary to fetch. Format: locations/{location}/reviewSummary |

### `locations.reviews`

#### `locations.reviews.list()`

Returns the paginated list of reviews for the specified location. For a location that is not verified, the list is empty.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No | Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. |
| `params.parent` | `string` | Yes | Required. The name of the location to fetch reviews for. |
| `params.pageToken` | `string` | No | Optional. If specified, it fetches the next page of reviews. |
| `params.pageSize` | `integer` | No | Optional. How many reviews to fetch per page. The maximum `page_size` is 50. |

#### `locations.reviews.deleteReply()`

Deletes the response to the specified review. This operation is only valid if the specified location is verified. Returns `FAILED_PRECONDITION` if the location is not verified.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the review reply to delete. |

#### `locations.reviews.updateReply()`

Updates the reply to the specified review. A reply is created if one does not exist. Returns `NOT_FOUND` if the location is not verified. The returned reply does not include the moderation state (`review_reply_state`) or policy violation; read the review with `GetReview`, `ListReviews`, or `SearchReviews` to get them.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Identifier. The resource name of the review reply. Format: locations/{location}/reviews/{review}/reply |
| `params.updateMask` | `string` | No | Optional. Update mask. |
| `params.requestBody` | `object` | Yes | The request body. |

#### `locations.reviews.get()`

Returns the specified review. Returns `NOT_FOUND` if the review does not exist, has been deleted, or belongs to a location that is not verified.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.name` | `string` | Yes | Required. The name of the review to fetch. |