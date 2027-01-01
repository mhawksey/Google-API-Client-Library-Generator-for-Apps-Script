# Blogger API - Apps Script Client Library

Auto-generated client library for using the **Blogger API (version: v3)** in Google Apps Script.

## Metadata

- **Last Checked:** Fri, 01 Jan 2027 00:42:23 GMT
- **Last Modified:** Fri, 01 Jan 2027 00:42:23 GMT
- **Created:** Sun, 20 Jul 2025 16:14:46 GMT



---

## API Reference

### `blogUserInfos`

#### `blogUserInfos.get()`

Gets one blog and user info pair by blog id and user id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.maxPosts` | `integer` | No |  |
| `params.userId` | `string` | Yes |  |
| `params.blogId` | `string` | Yes |  |

### `posts`

#### `posts.search()`

Searches for posts matching given query terms in the specified blog.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.orderBy` | `string` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.fetchBodies` | `boolean` | No |  |
| `params.q` | `string` | Yes |  |

#### `posts.revert()`

Reverts a published or scheduled post to draft state.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.postId` | `string` | Yes |  |
| `params.blogId` | `string` | Yes |  |

#### `posts.getByPath()`

Gets a post by path.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.maxComments` | `integer` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.view` | `string` | No |  |
| `params.path` | `string` | Yes |  |

#### `posts.list()`

Lists posts.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.fetchImages` | `boolean` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.sortOption` | `string` | No | Sort direction applied to post list. |
| `params.orderBy` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.status` | `string` | No |  |
| `params.view` | `string` | No |  |
| `params.maxResults` | `integer` | No |  |
| `params.endDate` | `string` | No |  |
| `params.startDate` | `string` | No |  |
| `params.labels` | `string` | No |  |
| `params.fetchBodies` | `boolean` | No |  |

#### `posts.insert()`

Inserts a post.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.fetchBody` | `boolean` | No |  |
| `params.fetchImages` | `boolean` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.isDraft` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `posts.patch()`

Patches a post.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.postId` | `string` | Yes |  |
| `params.revert` | `boolean` | No |  |
| `params.publish` | `boolean` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.fetchImages` | `boolean` | No |  |
| `params.fetchBody` | `boolean` | No |  |
| `params.maxComments` | `integer` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `posts.delete()`

Deletes a post by blog id and post id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.postId` | `string` | Yes |  |
| `params.useTrash` | `boolean` | No | Move to Trash if possible |
| `params.blogId` | `string` | Yes |  |

#### `posts.publish()`

Publishes a post.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.publishDate` | `string` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.postId` | `string` | Yes |  |

#### `posts.get()`

Gets a post by blog id and post id

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.fetchBody` | `boolean` | No |  |
| `params.fetchImages` | `boolean` | No |  |
| `params.maxComments` | `integer` | No |  |
| `params.postId` | `string` | Yes |  |
| `params.view` | `string` | No |  |

#### `posts.update()`

Updates a post by blog id and post id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.fetchImages` | `boolean` | No |  |
| `params.postId` | `string` | Yes |  |
| `params.revert` | `boolean` | No |  |
| `params.fetchBody` | `boolean` | No |  |
| `params.maxComments` | `integer` | No |  |
| `params.publish` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `users`

#### `users.get()`

Gets one user by user_id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.userId` | `string` | Yes |  |

### `comments`

#### `comments.get()`

Gets a comment by id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.commentId` | `string` | Yes |  |
| `params.view` | `string` | No |  |
| `params.postId` | `string` | Yes |  |

#### `comments.removeContent()`

Removes the content of a comment by blog id, post id and comment id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.commentId` | `string` | Yes |  |
| `params.postId` | `string` | Yes |  |

#### `comments.list()`

Lists comments.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.fetchBodies` | `boolean` | No |  |
| `params.maxResults` | `integer` | No |  |
| `params.startDate` | `string` | No |  |
| `params.view` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.postId` | `string` | Yes |  |
| `params.status` | `string` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.endDate` | `string` | No |  |

#### `comments.listByBlog()`

Lists comments by blog.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.endDate` | `string` | No |  |
| `params.maxResults` | `integer` | No |  |
| `params.status` | `string` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.startDate` | `string` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.fetchBodies` | `boolean` | No |  |

#### `comments.markAsSpam()`

Marks a comment as spam by blog id, post id and comment id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.commentId` | `string` | Yes |  |
| `params.blogId` | `string` | Yes |  |
| `params.postId` | `string` | Yes |  |

#### `comments.delete()`

Deletes a comment by blog id, post id and comment id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.postId` | `string` | Yes |  |
| `params.blogId` | `string` | Yes |  |
| `params.commentId` | `string` | Yes |  |

#### `comments.approve()`

Marks a comment as not spam by blog id, post id and comment id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.commentId` | `string` | Yes |  |
| `params.postId` | `string` | Yes |  |
| `params.blogId` | `string` | Yes |  |

### `postUserInfos`

#### `postUserInfos.get()`

Gets one post and user info pair, by post_id and user_id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.maxComments` | `integer` | No |  |
| `params.postId` | `string` | Yes |  |
| `params.userId` | `string` | Yes |  |
| `params.blogId` | `string` | Yes |  |

#### `postUserInfos.list()`

Lists post and user info pairs.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.orderBy` | `string` | No |  |
| `params.status` | `string` | No |  |
| `params.fetchBodies` | `boolean` | No |  |
| `params.pageToken` | `string` | No |  |
| `params.endDate` | `string` | No |  |
| `params.maxResults` | `integer` | No |  |
| `params.userId` | `string` | Yes |  |
| `params.view` | `string` | No |  |
| `params.labels` | `string` | No |  |
| `params.startDate` | `string` | No |  |

### `pages`

#### `pages.get()`

Gets a page by blog id and page id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.pageId` | `string` | Yes |  |
| `params.view` | `string` | No |  |

#### `pages.patch()`

Patches a page.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.pageId` | `string` | Yes |  |
| `params.revert` | `boolean` | No |  |
| `params.publish` | `boolean` | No |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `pages.publish()`

Publishes a page.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.pageId` | `string` | Yes |  |

#### `pages.delete()`

Deletes a page by blog id and page id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.useTrash` | `boolean` | No | Move to Trash if possible |
| `params.blogId` | `string` | Yes |  |
| `params.pageId` | `string` | Yes |  |

#### `pages.list()`

Lists pages.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.pageToken` | `string` | No |  |
| `params.maxResults` | `integer` | No |  |
| `params.status` | `string` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.fetchBodies` | `boolean` | No |  |
| `params.view` | `string` | No |  |

#### `pages.revert()`

Reverts a published or scheduled page to draft state.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.pageId` | `string` | Yes |  |

#### `pages.insert()`

Inserts a page.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.isDraft` | `boolean` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

#### `pages.update()`

Updates a page by blog id and page id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.revert` | `boolean` | No |  |
| `params.publish` | `boolean` | No |  |
| `params.blogId` | `string` | Yes |  |
| `params.pageId` | `string` | Yes |  |
| `params.requestBody` | `object` | Yes | The request body. |

### `blogs`

#### `blogs.getByUrl()`

Gets a blog by url.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.url` | `string` | Yes |  |
| `params.view` | `string` | No | Unspecified is interpreted as READER. |

#### `blogs.listByUser()`

Lists blogs by user.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.view` | `string` | No | Unspecified is interpreted as the user's role on the blog. |
| `params.userId` | `string` | Yes |  |
| `params.status` | `string` | No | Default value of status is LIVE. |
| `params.role` | `string` | No |  |
| `params.fetchUserInfo` | `boolean` | No |  |

#### `blogs.get()`

Gets a blog by id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.maxPosts` | `integer` | No |  |
| `params.view` | `string` | No | Unspecified is interpreted as READER. |
| `params.blogId` | `string` | Yes |  |

### `pageViews`

#### `pageViews.get()`

Gets page views by blog id.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `params.blogId` | `string` | Yes |  |
| `params.range` | `string` | No |  |