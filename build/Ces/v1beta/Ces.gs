
/**
 * Google Apps Script client library for the Gemini Enterprise for Customer Experience API
 * Documentation URL: https://docs.cloud.google.com/customer-engagement-ai/conversational-agents/ps
 * Generator: https://github.com/mhawksey/Google-API-Client-Library-Generator-for-Apps-Script/
 * @class
 */
class Ces {
  /**
   * @constructor
   * @param {object} [config] - Optional configuration object.
   * @param {string} [config.token] - An explicit OAuth2 token.
   * @param {object} [config.backoff] - Configuration for exponential backoff.
   */
  constructor(config = {}) {
    this._token = config.token || ScriptApp.getOAuthToken();
    this._backoffConfig = Object.assign({ retries: 3, baseDelay: 1000 }, config.backoff);
    this._rootUrl = 'https://ces.googleapis.com/';
    this._servicePath = '';


    this.projects = {};

    this.projects.locations = {};
    this.projects.locations.updateSecuritySettings = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}/locations', 'GET', apiParams, clientConfig);
    this.projects.locations.getSecuritySettings = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.dlpTemplates = {};
    this.projects.locations.dlpTemplates.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/dlpTemplates:delete', 'POST', apiParams, clientConfig);
    this.projects.locations.dlpTemplates.getLookup = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/dlpTemplates:lookup', 'GET', apiParams, clientConfig);
    this.projects.locations.dlpTemplates.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/dlpTemplates', 'POST', apiParams, clientConfig);
    this.projects.locations.dlpTemplates.update = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/dlpTemplates:update', 'POST', apiParams, clientConfig);
    this.projects.locations.dlpTemplates.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/dlpTemplates', 'GET', apiParams, clientConfig);

    this.projects.locations.operations = {};
    this.projects.locations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.apps = {};
    this.projects.locations.apps.getExtendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/extendedAgentCard', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.runAssistant = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+app}:runAssistant', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.chatAiAssistant = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+app}:chatAiAssistant', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.exportApp = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:exportApp', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.copyApp = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:copyApp', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.executeTool = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}:executeTool', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.testRedaction = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+app}:testRedaction', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/apps', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.runEvaluation = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+app}:runEvaluation', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.importApp = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/apps:importApp', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.importEvaluations = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}:importEvaluations', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/apps', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.generateOnboardingSuggestions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:generateOnboardingSuggestions', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.generateAppResource = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}:generateAppResource', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.testPersonaVoice = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+app}:testPersonaVoice', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.syncAppConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:syncAppConfig', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.retrieveToolSchema = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}:retrieveToolSchema', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.commitAndPushAppConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:commitAndPushAppConfig', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.resolveGitOpsConflicts = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:resolveGitOpsConflicts', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.fetchGitStatus = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:fetchGitStatus', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.assistantSessions = {};
    this.projects.locations.apps.assistantSessions.cancelAssistantTurn = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:cancelAssistantTurn', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.assistantSessions.streamChatAiAssistant = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:streamChatAiAssistant', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.assistantSessions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.assistantSessions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.assistantSessions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/assistantSessions', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.assistantSessions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/assistantSessions', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.assistantSessions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.apps.changelogs = {};
    this.projects.locations.apps.changelogs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.changelogs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/changelogs', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.examples = {};
    this.projects.locations.apps.examples.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/examples', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.examples.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.examples.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/examples', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.examples.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.examples.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.apps.message = {};
    this.projects.locations.apps.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/message:send', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/message:stream', 'POST', apiParams, clientConfig);

    this.projects.locations.apps.guardrails = {};
    this.projects.locations.apps.guardrails.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/guardrails', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.guardrails.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/guardrails', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.guardrails.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.guardrails.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.guardrails.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.apps.branches = {};
    this.projects.locations.apps.branches.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.branches.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/branches', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.branches.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.branches.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/branches', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.evaluations = {};
    this.projects.locations.apps.evaluations.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.uploadEvaluationAudio = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:uploadEvaluationAudio', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluations', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluations', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.export = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluations:export', 'POST', apiParams, clientConfig);

    this.projects.locations.apps.evaluations.results = {};
    this.projects.locations.apps.evaluations.results.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.results.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.results.runEvaluationResultMetrics = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+evaluationResultId}:runEvaluationResultMetrics', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.results.export = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/results:export', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluations.results.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/results', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.evaluationExpectations = {};
    this.projects.locations.apps.evaluationExpectations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.evaluationExpectations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluationExpectations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluationExpectations', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluationExpectations.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluationExpectations', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluationExpectations.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.apps.toolsets = {};
    this.projects.locations.apps.toolsets.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/toolsets', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.toolsets.retrieveTools = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+toolset}:retrieveTools', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.toolsets.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.toolsets.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.toolsets.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.toolsets.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/toolsets', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.tools = {};
    this.projects.locations.apps.tools.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/tools', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.tools.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.tools.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/tools', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.tools.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.tools.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.apps.evaluationDatasets = {};
    this.projects.locations.apps.evaluationDatasets.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.evaluationDatasets.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluationDatasets', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluationDatasets.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluationDatasets', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluationDatasets.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.evaluationDatasets.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.scheduledEvaluationRuns = {};
    this.projects.locations.apps.scheduledEvaluationRuns.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/scheduledEvaluationRuns', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.scheduledEvaluationRuns.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.scheduledEvaluationRuns.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/scheduledEvaluationRuns', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.scheduledEvaluationRuns.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.scheduledEvaluationRuns.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.conversations = {};
    this.projects.locations.apps.conversations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.conversations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.conversations.batchDelete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/conversations:batchDelete', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.conversations.generateEvaluation = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+conversation}:generateEvaluation', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.conversations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/conversations', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.deployments = {};
    this.projects.locations.apps.deployments.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.deployments.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.deployments.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/deployments', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.deployments.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.deployments.getExtendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/extendedAgentCard', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.deployments.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/deployments', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.deployments.message = {};
    this.projects.locations.apps.deployments.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/message:stream', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.deployments.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/message:send', 'POST', apiParams, clientConfig);

    this.projects.locations.apps.sessions = {};
    this.projects.locations.apps.sessions.generateChatToken = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:generateChatToken', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.sessions.runSession = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+session}:runSession', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.sessions.streamRunSession = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+session}:streamRunSession', 'POST', apiParams, clientConfig);

    this.projects.locations.apps.versions = {};
    this.projects.locations.apps.versions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/versions', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.versions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.versions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.versions.restore = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}:restore', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.versions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.versions.getExtendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/extendedAgentCard', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.versions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/versions', 'POST', apiParams, clientConfig);

    this.projects.locations.apps.versions.message = {};
    this.projects.locations.apps.versions.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/message:stream', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.versions.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+tenant}/message:send', 'POST', apiParams, clientConfig);

    this.projects.locations.apps.agents = {};
    this.projects.locations.apps.agents.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/agents', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.agents.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.agents.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.agents.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/agents', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.agents.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.apps.pullRequests = {};
    this.projects.locations.apps.pullRequests.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/pullRequests', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.pullRequests.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/pullRequests', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.pullRequests.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.apps.pullRequests.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.apps.evaluationRuns = {};
    this.projects.locations.apps.evaluationRuns.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluationRuns', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.evaluationRuns.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.evaluationRuns.export = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+parent}/evaluationRuns:export', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.evaluationRuns.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta/{+name}', 'GET', apiParams, clientConfig);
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
