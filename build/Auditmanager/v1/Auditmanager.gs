
/**
 * Google Apps Script client library for the Audit Manager API
 * Documentation URL: https://cloud.google.com/assured-workloads/docs/audit-manager
 * Generator: https://github.com/mhawksey/Google-API-Client-Library-Generator-for-Apps-Script/
 * @class
 */
class Auditmanager {
  /**
   * @constructor
   * @param {object} [config] - Optional configuration object.
   * @param {string} [config.token] - An explicit OAuth2 token.
   * @param {object} [config.backoff] - Configuration for exponential backoff.
   */
  constructor(config = {}) {
    this._token = config.token || ScriptApp.getOAuthToken();
    this._backoffConfig = Object.assign({ retries: 3, baseDelay: 1000 }, config.backoff);
    this._rootUrl = 'https://auditmanager.googleapis.com/';
    this._servicePath = '';


    this.organizations = {};

    this.organizations.locations = {};
    this.organizations.locations.enrollResource = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}:enrollResource', 'POST', apiParams, clientConfig);
    this.organizations.locations.downloadCertifications = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}:downloadCertifications', 'POST', apiParams, clientConfig);

    this.organizations.locations.auditScopeReports = {};
    this.organizations.locations.auditScopeReports.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}/auditScopeReports:generate', 'POST', apiParams, clientConfig);

    this.organizations.locations.resourceEnrollmentStatuses = {};
    this.organizations.locations.resourceEnrollmentStatuses.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/resourceEnrollmentStatuses', 'GET', apiParams, clientConfig);
    this.organizations.locations.resourceEnrollmentStatuses.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.organizations.locations.standards = {};

    this.organizations.locations.standards.controls = {};
    this.organizations.locations.standards.controls.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/controls', 'GET', apiParams, clientConfig);

    this.organizations.locations.operations = {};
    this.organizations.locations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.organizations.locations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
    this.organizations.locations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'DELETE', apiParams, clientConfig);
    this.organizations.locations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}/operations', 'GET', apiParams, clientConfig);

    this.organizations.locations.auditReports = {};
    this.organizations.locations.auditReports.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}/auditReports:generate', 'POST', apiParams, clientConfig);
    this.organizations.locations.auditReports.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditReports', 'GET', apiParams, clientConfig);
    this.organizations.locations.auditReports.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.organizations.locations.auditSchedules = {};
    this.organizations.locations.auditSchedules.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
    this.organizations.locations.auditSchedules.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditSchedules', 'POST', apiParams, clientConfig);
    this.organizations.locations.auditSchedules.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'PATCH', apiParams, clientConfig);
    this.organizations.locations.auditSchedules.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditSchedules', 'GET', apiParams, clientConfig);

    this.organizations.locations.operationIds = {};
    this.organizations.locations.operationIds.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.organizations.locations.operationDetails = {};
    this.organizations.locations.operationDetails.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.projects = {};

    this.projects.locations = {};
    this.projects.locations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}/locations', 'GET', apiParams, clientConfig);
    this.projects.locations.enrollResource = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}:enrollResource', 'POST', apiParams, clientConfig);
    this.projects.locations.downloadCertifications = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}:downloadCertifications', 'POST', apiParams, clientConfig);

    this.projects.locations.operationDetails = {};
    this.projects.locations.operationDetails.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.auditScopeReports = {};
    this.projects.locations.auditScopeReports.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}/auditScopeReports:generate', 'POST', apiParams, clientConfig);

    this.projects.locations.standards = {};

    this.projects.locations.standards.controls = {};
    this.projects.locations.standards.controls.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/controls', 'GET', apiParams, clientConfig);

    this.projects.locations.operationIds = {};
    this.projects.locations.operationIds.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.resourceEnrollmentStatuses = {};
    this.projects.locations.resourceEnrollmentStatuses.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.auditReports = {};
    this.projects.locations.auditReports.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}/auditReports:generate', 'POST', apiParams, clientConfig);
    this.projects.locations.auditReports.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.auditReports.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditReports', 'GET', apiParams, clientConfig);

    this.projects.locations.auditSchedules = {};
    this.projects.locations.auditSchedules.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.auditSchedules.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditSchedules', 'POST', apiParams, clientConfig);
    this.projects.locations.auditSchedules.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.auditSchedules.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditSchedules', 'GET', apiParams, clientConfig);

    this.projects.locations.operations = {};
    this.projects.locations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.folders = {};

    this.folders.locations = {};
    this.folders.locations.downloadCertifications = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}:downloadCertifications', 'POST', apiParams, clientConfig);
    this.folders.locations.enrollResource = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}:enrollResource', 'POST', apiParams, clientConfig);

    this.folders.locations.auditSchedules = {};
    this.folders.locations.auditSchedules.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditSchedules', 'GET', apiParams, clientConfig);
    this.folders.locations.auditSchedules.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditSchedules', 'POST', apiParams, clientConfig);
    this.folders.locations.auditSchedules.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'PATCH', apiParams, clientConfig);
    this.folders.locations.auditSchedules.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.folders.locations.resourceEnrollmentStatuses = {};
    this.folders.locations.resourceEnrollmentStatuses.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
    this.folders.locations.resourceEnrollmentStatuses.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/resourceEnrollmentStatuses', 'GET', apiParams, clientConfig);

    this.folders.locations.operationIds = {};
    this.folders.locations.operationIds.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.folders.locations.operationDetails = {};
    this.folders.locations.operationDetails.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);

    this.folders.locations.auditScopeReports = {};
    this.folders.locations.auditScopeReports.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}/auditScopeReports:generate', 'POST', apiParams, clientConfig);

    this.folders.locations.standards = {};

    this.folders.locations.standards.controls = {};
    this.folders.locations.standards.controls.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/controls', 'GET', apiParams, clientConfig);

    this.folders.locations.auditReports = {};
    this.folders.locations.auditReports.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+parent}/auditReports', 'GET', apiParams, clientConfig);
    this.folders.locations.auditReports.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+scope}/auditReports:generate', 'POST', apiParams, clientConfig);
    this.folders.locations.auditReports.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1/{+name}', 'GET', apiParams, clientConfig);
  }

/**
 * @private Builds the full request URL and options object for a request.
 */
_buildRequestDetails(path, httpMethod, apiParams, clientConfig = {}) {
    let url;
    if (path.startsWith('/upload/')) {
        url = 'https://www.googleapis.com' + path;
    } else {
        url = this._rootUrl + this._servicePath + path;
    }

    const remainingParams = { ...apiParams };
    const pathParams = url.match(/{[^{}]+}/g) || [];

    pathParams.forEach(placeholder => {
        const isPlus = placeholder.startsWith('{+');
        const paramName = placeholder.slice(isPlus ? 2 : 1, -1);
        if (Object.prototype.hasOwnProperty.call(remainingParams, paramName)) {
            url = url.replace(placeholder, remainingParams[paramName]);
            delete remainingParams[paramName];
        }
    });

    const options = {
        method: httpMethod,
        headers: {
            'Authorization': 'Bearer ' + this._token,
            ...(clientConfig.headers || {}),
        },
        muteHttpExceptions: true,
    };

    if (apiParams && apiParams.media && apiParams.media.body) {
        let mediaBlob;
        // Check if the body is already a blob by "duck typing" for the getBytes method.
        if (apiParams.media.body.getBytes && typeof apiParams.media.body.getBytes === 'function') {
            mediaBlob = apiParams.media.body;
        } else {
            // If it's not a blob (e.g., a string or byte array), create one.
            mediaBlob = Utilities.newBlob(apiParams.media.body);
        }

        const hasMetadata = apiParams.requestBody && Object.keys(apiParams.requestBody).length > 0;

        if (hasMetadata) {
            // ** Multipart Upload (Media + Metadata) **
            remainingParams.uploadType = 'multipart';
            
            const boundary = '----' + Utilities.getUuid();
            const metadata = apiParams.requestBody;

            let requestData = '--' + boundary + '\r\n';
            requestData += 'Content-Type: application/json; charset=UTF-8\r\n\r\n';
            requestData += JSON.stringify(metadata) + '\r\n';
            requestData += '--' + boundary + '\r\n';
            requestData += 'Content-Type: ' + apiParams.media.mimeType + '\r\n\r\n';
            
            const payloadBytes = Utilities.newBlob(requestData).getBytes()
                .concat(mediaBlob.getBytes())
                .concat(Utilities.newBlob('\r\n--' + boundary + '--').getBytes());

            options.contentType = 'multipart/related; boundary=' + boundary;
            options.payload = payloadBytes;

        } else {
            // ** Simple Media Upload (Media only) **
            remainingParams.uploadType = 'media';

            options.contentType = mediaBlob.getContentType();
            options.payload = mediaBlob.getBytes();
        }

    } else if (apiParams && apiParams.requestBody) {
        options.contentType = 'application/json';
        options.payload = JSON.stringify(apiParams.requestBody);
    }
    const queryParts = [];
    for (const key in remainingParams) {
        if (key !== 'requestBody' && key !== 'media') {
            queryParts.push(`${encodeURIComponent(key)}=${encodeURIComponent(remainingParams[key])}`);
        }
    }
    if (queryParts.length > 0) {
        url += '?' + queryParts.join('&');
    }

    return { url, options };
}

  /**
   * @private Makes the HTTP request with exponential backoff for retries.
   * @return {Promise<object>} A promise that resolves with the response object.
   */
  async _makeRequest(path, httpMethod, apiParams, clientConfig = {}) {
    const isMediaDownload = apiParams.alt === 'media';

    const { url, options } = this._buildRequestDetails(path, httpMethod, apiParams, clientConfig);

    for (let i = 0; i <= this._backoffConfig.retries; i++) {
      const response = UrlFetchApp.fetch(url, options);
      const responseCode = response.getResponseCode();
      const responseHeaders = response.getAllHeaders();

      if (responseCode >= 200 && responseCode < 300) {
        // Prioritize responseType:'blob' and media downloads to return raw data.
        if ((clientConfig && (clientConfig.responseType === 'blob' || clientConfig.responseType === 'stream')) || isMediaDownload) {
          return {
            data: response.getBlob(),
            status: responseCode,
            headers: responseHeaders,
          };
        }

        const responseText = response.getContentText();
        // Handle empty responses, which are valid (e.g., a 204 No Content).
        const responseBody = responseText ? JSON.parse(responseText) : {};
        return {
          data: responseBody,
          status: responseCode,
          headers: responseHeaders,
        };
      }

      const retryableErrors = [429, 500, 503];
      if (retryableErrors.includes(responseCode) && i < this._backoffConfig.retries) {
        const delay = this._backoffConfig.baseDelay * Math.pow(2, i) + Math.random() * 1000;
        Utilities.sleep(delay);
        continue;
      }

      const responseText = response.getContentText(); // Get response text for error
      let errorMessage = `Request failed with status ${responseCode}`;
      try {
        const errorObj = JSON.parse(responseText);
        if (errorObj.error && errorObj.error.message) {
          errorMessage += `: ${errorObj.error.message}`;
        }
      } catch (e) {
        // If the error response isn't JSON, include the raw text.
        if (responseText) {
          errorMessage += `. Response: ${responseText}`;
        }
      }
      throw new Error(errorMessage);
    }

    throw new Error('Request failed after multiple retries.');
  }
}
