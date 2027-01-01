
/**
 * Google Apps Script client library for the Agent Platform API
 * Documentation URL: https://cloud.google.com/vertex-ai/
 * Generator: https://github.com/mhawksey/Google-API-Client-Library-Generator-for-Apps-Script/
 * @class
 */
class Aiplatform {
  /**
   * @constructor
   * @param {object} [config] - Optional configuration object.
   * @param {string} [config.token] - An explicit OAuth2 token.
   * @param {object} [config.backoff] - Configuration for exponential backoff.
   */
  constructor(config = {}) {
    this._token = config.token || ScriptApp.getOAuthToken();
    this._backoffConfig = Object.assign({ retries: 3, baseDelay: 1000 }, config.backoff);
    this._rootUrl = 'https://aiplatform.googleapis.com/';
    this._servicePath = '';


    this.notebookRuntimeTemplates = {};

    this.notebookRuntimeTemplates.operations = {};
    this.notebookRuntimeTemplates.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.notebookRuntimeTemplates.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.notebookRuntimeTemplates.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.notebookRuntimeTemplates.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.notebookRuntimeTemplates.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.evaluationItems = {};

    this.evaluationItems.operations = {};
    this.evaluationItems.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.evaluationItems.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.evaluationItems.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.evaluationItems.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.persistentResources = {};

    this.persistentResources.operations = {};
    this.persistentResources.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.persistentResources.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.persistentResources.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.persistentResources.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.persistentResources.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.tuningJobs = {};

    this.tuningJobs.operations = {};
    this.tuningJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.tuningJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.tuningJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.tuningJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.pipelineJobs = {};

    this.pipelineJobs.operations = {};
    this.pipelineJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.pipelineJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.pipelineJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.pipelineJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.pipelineJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.v1beta1 = {};
    this.v1beta1.evaluateDataset = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1:evaluateDataset', 'POST', apiParams, clientConfig);
    this.v1beta1.generateInstanceRubrics = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1:generateInstanceRubrics', 'POST', apiParams, clientConfig);
    this.v1beta1.evaluateInstances = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1:evaluateInstances', 'POST', apiParams, clientConfig);

    this.dataLabelingJobs = {};

    this.dataLabelingJobs.operations = {};
    this.dataLabelingJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.dataLabelingJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.dataLabelingJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.dataLabelingJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.dataLabelingJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.semanticGovernancePolicies = {};

    this.semanticGovernancePolicies.operations = {};
    this.semanticGovernancePolicies.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.semanticGovernancePolicies.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.semanticGovernancePolicies.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.semanticGovernancePolicies.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.semanticGovernancePolicies.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.semanticGovernancePolicySets = {};

    this.semanticGovernancePolicySets.operations = {};
    this.semanticGovernancePolicySets.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.semanticGovernancePolicySets.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.semanticGovernancePolicySets.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.semanticGovernancePolicySets.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.semanticGovernancePolicySets.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.reasoningEngines = {};
    this.reasoningEngines.cancelAsyncQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancelAsyncQuery', 'POST', apiParams, clientConfig);
    this.reasoningEngines.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.asyncQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:asyncQuery', 'POST', apiParams, clientConfig);
    this.reasoningEngines.executeCode = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:executeCode', 'POST', apiParams, clientConfig);
    this.reasoningEngines.streamQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:streamQuery', 'POST', apiParams, clientConfig);
    this.reasoningEngines.query = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:query', 'POST', apiParams, clientConfig);
    this.reasoningEngines.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.reasoningEngines.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/reasoningEngines', 'POST', apiParams, clientConfig);
    this.reasoningEngines.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/reasoningEngines', 'GET', apiParams, clientConfig);
    this.reasoningEngines.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.reasoningEngines.sessions = {};
    this.reasoningEngines.sessions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sessions', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sessions.appendEvent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:appendEvent', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sessions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.reasoningEngines.sessions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sessions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sessions', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sessions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sessions.events = {};
    this.reasoningEngines.sessions.events.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/events', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sessions.operations = {};
    this.reasoningEngines.sessions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sessions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sessions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sessions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sessions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.reasoningEngines.operations = {};
    this.reasoningEngines.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.reasoningEngines.feedbackEntries = {};

    this.reasoningEngines.feedbackEntries.operations = {};
    this.reasoningEngines.feedbackEntries.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.feedbackEntries.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.reasoningEngines.feedbackEntries.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.feedbackEntries.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.feedbackEntries.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sandboxEnvironments = {};
    this.reasoningEngines.sandboxEnvironments.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.bidiExecute = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:bidiExecute', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironments', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.resume = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:resume', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.authorizeAccess = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:authorizeAccess', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.execute = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:execute', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironments', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.pause = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:pause', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.snapshot = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:snapshot', 'POST', apiParams, clientConfig);

    this.reasoningEngines.sandboxEnvironments.operations = {};
    this.reasoningEngines.sandboxEnvironments.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironments.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sandboxEnvironmentSnapshots = {};
    this.reasoningEngines.sandboxEnvironmentSnapshots.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironmentSnapshots', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentSnapshots.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentSnapshots.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sandboxEnvironmentSnapshots.operations = {};
    this.reasoningEngines.sandboxEnvironmentSnapshots.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentSnapshots.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentSnapshots.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentSnapshots.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentSnapshots.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a = {};
    this.reasoningEngines.a2a.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a.tasks = {};
    this.reasoningEngines.a2a.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.a2a.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a.tasks.pushNotificationConfigs = {};
    this.reasoningEngines.a2a.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a.message = {};
    this.reasoningEngines.a2a.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);
    this.reasoningEngines.a2a.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);

    this.reasoningEngines.a2a.v1 = {};
    this.reasoningEngines.a2a.v1.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.v1.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.v1.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a.v1.tasks = {};
    this.reasoningEngines.a2a.v1.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.v1.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.a2a.v1.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.a2a.v1.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a.v1.tasks.pushNotificationConfigs = {};
    this.reasoningEngines.a2a.v1.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.a2a.v1.message = {};
    this.reasoningEngines.a2a.v1.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);
    this.reasoningEngines.a2a.v1.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);

    this.reasoningEngines.examples = {};

    this.reasoningEngines.examples.operations = {};
    this.reasoningEngines.examples.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.examples.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.reasoningEngines.examples.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.examples.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.reasoningEngines.memories = {};
    this.reasoningEngines.memories.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.reasoningEngines.memories.retrieve = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieve', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.rollback = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:rollback', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:purge', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:generate', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.memories.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'GET', apiParams, clientConfig);
    this.reasoningEngines.memories.ingestEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:ingestEvents', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.retrieveProfiles = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieveProfiles', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.memories.operations = {};
    this.reasoningEngines.memories.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.memories.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.memories.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.reasoningEngines.memories.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.memories.revisions = {};
    this.reasoningEngines.memories.revisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'GET', apiParams, clientConfig);
    this.reasoningEngines.memories.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sandboxEnvironmentTemplates = {};
    this.reasoningEngines.sandboxEnvironmentTemplates.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironmentTemplates', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironmentTemplates', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.sandboxEnvironmentTemplates.operations = {};
    this.reasoningEngines.sandboxEnvironmentTemplates.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.reasoningEngines.sandboxEnvironmentTemplates.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions = {};
    this.reasoningEngines.runtimeRevisions.query = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:query', 'POST', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.streamQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:streamQuery', 'POST', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.operations = {};
    this.reasoningEngines.runtimeRevisions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a = {};
    this.reasoningEngines.runtimeRevisions.a2a.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.v1 = {};
    this.reasoningEngines.runtimeRevisions.a2a.v1.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.v1.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.v1.message = {};
    this.reasoningEngines.runtimeRevisions.a2a.v1.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.v1.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks = {};
    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks.pushNotificationConfigs = {};
    this.reasoningEngines.runtimeRevisions.a2a.v1.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.message = {};
    this.reasoningEngines.runtimeRevisions.a2a.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.tasks = {};
    this.reasoningEngines.runtimeRevisions.a2a.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);
    this.reasoningEngines.runtimeRevisions.a2a.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);

    this.reasoningEngines.runtimeRevisions.a2a.tasks.pushNotificationConfigs = {};
    this.reasoningEngines.runtimeRevisions.a2a.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.migratableResources = {};

    this.migratableResources.operations = {};
    this.migratableResources.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.migratableResources.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.migratableResources.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.migratableResources.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.migratableResources.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.notebookRuntimes = {};

    this.notebookRuntimes.operations = {};
    this.notebookRuntimes.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.notebookRuntimes.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.notebookRuntimes.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.notebookRuntimes.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.notebookRuntimes.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.skills = {};

    this.skills.operations = {};
    this.skills.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.skills.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.skills.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.skills.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.skills.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.modelDevelopmentSessions = {};

    this.modelDevelopmentSessions.operations = {};
    this.modelDevelopmentSessions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.modelDevelopmentSessions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.modelDevelopmentSessions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.modelDevelopmentSessions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.modelDevelopmentSessions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.metadataStores = {};

    this.metadataStores.artifacts = {};

    this.metadataStores.artifacts.operations = {};
    this.metadataStores.artifacts.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.metadataStores.artifacts.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.metadataStores.artifacts.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.metadataStores.artifacts.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.metadataStores.artifacts.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.metadataStores.contexts = {};

    this.metadataStores.contexts.operations = {};
    this.metadataStores.contexts.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.metadataStores.contexts.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.metadataStores.contexts.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.metadataStores.contexts.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.metadataStores.contexts.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.metadataStores.operations = {};
    this.metadataStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.metadataStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.metadataStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.metadataStores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.metadataStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.metadataStores.executions = {};

    this.metadataStores.executions.operations = {};
    this.metadataStores.executions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.metadataStores.executions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.metadataStores.executions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.metadataStores.executions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.metadataStores.executions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.vertexExpress = {};
    this.vertexExpress.retrieveExpressProject = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/vertexExpress:retrieveExpressProject', 'GET', apiParams, clientConfig);
    this.vertexExpress.signUp = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/vertexExpress:signUp', 'POST', apiParams, clientConfig);

    this.vertexExpress.Eligibility = {};
    this.vertexExpress.Eligibility.check = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/vertexExpress/Eligibility:check', 'GET', apiParams, clientConfig);

    this.onlineEvaluators = {};

    this.onlineEvaluators.operations = {};
    this.onlineEvaluators.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.onlineEvaluators.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.onlineEvaluators.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.onlineEvaluators.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.onlineEvaluators.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.media = {};
    this.media.upload = async (apiParams = {}, clientConfig = {}) => {
      // If apiParams.media is provided, use the upload path; otherwise, use the standard path.
      const path = apiParams.media ? '/upload/v1beta1/{+parent}/ragFiles:upload' : 'v1beta1/{+parent}/ragFiles:upload';
      return this._makeRequest(path, 'POST', apiParams, clientConfig);
    };
    this.media.download = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:download', 'GET', apiParams, clientConfig);

    this.environments = {};

    this.environments.operations = {};
    this.environments.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.indexEndpoints = {};

    this.indexEndpoints.operations = {};
    this.indexEndpoints.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.indexEndpoints.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.indexEndpoints.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.indexEndpoints.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.indexEndpoints.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.taskStores = {};

    this.taskStores.operations = {};
    this.taskStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.taskStores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.taskStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.taskStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.taskStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.exampleStores = {};

    this.exampleStores.operations = {};
    this.exampleStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.exampleStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.exampleStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.exampleStores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.exampleStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.featureGroups = {};

    this.featureGroups.operations = {};
    this.featureGroups.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.featureGroups.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.featureGroups.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featureGroups.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.featureGroups.features = {};

    this.featureGroups.features.operations = {};
    this.featureGroups.features.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.featureGroups.features.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.featureGroups.features.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featureGroups.features.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.featureGroups.featureMonitors = {};

    this.featureGroups.featureMonitors.operations = {};
    this.featureGroups.featureMonitors.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featureGroups.featureMonitors.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.featureGroups.featureMonitors.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.featureGroups.featureMonitors.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.memoryBanks = {};
    this.memoryBanks.ingestEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:ingestEvents', 'POST', apiParams, clientConfig);

    this.memoryBanks.memories = {};
    this.memoryBanks.memories.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.memoryBanks.memories.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:purge', 'POST', apiParams, clientConfig);
    this.memoryBanks.memories.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'POST', apiParams, clientConfig);
    this.memoryBanks.memories.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.memoryBanks.memories.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'GET', apiParams, clientConfig);
    this.memoryBanks.memories.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:generate', 'POST', apiParams, clientConfig);
    this.memoryBanks.memories.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.memoryBanks.memories.retrieve = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieve', 'POST', apiParams, clientConfig);
    this.memoryBanks.memories.rollback = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:rollback', 'POST', apiParams, clientConfig);
    this.memoryBanks.memories.retrieveProfiles = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieveProfiles', 'POST', apiParams, clientConfig);

    this.memoryBanks.memories.operations = {};
    this.memoryBanks.memories.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.memoryBanks.memories.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.memoryBanks.memories.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.memoryBanks.memories.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.memoryBanks.memories.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.memoryBanks.memories.revisions = {};
    this.memoryBanks.memories.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.memoryBanks.memories.revisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'GET', apiParams, clientConfig);

    this.memoryBanks.operations = {};
    this.memoryBanks.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.memoryBanks.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.memoryBanks.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.memoryBanks.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.memoryBanks.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.extensions = {};

    this.extensions.operations = {};
    this.extensions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.extensions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.extensions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.extensions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.extensions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.deploymentResourcePools = {};

    this.deploymentResourcePools.operations = {};
    this.deploymentResourcePools.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.deploymentResourcePools.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.deploymentResourcePools.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.deploymentResourcePools.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.deploymentResourcePools.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.interactions = {};
    this.interactions.getStream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:stream', 'GET', apiParams, clientConfig);
    this.interactions.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.interactions.getPoll = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:poll', 'GET', apiParams, clientConfig);

    this.schedules = {};

    this.schedules.operations = {};
    this.schedules.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.schedules.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.schedules.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.schedules.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.schedules.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects = {};
    this.projects.getCacheConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.fetchPublisherModelConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:fetchPublisherModelConfig', 'GET', apiParams, clientConfig);
    this.projects.setPublisherModelConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:setPublisherModelConfig', 'POST', apiParams, clientConfig);
    this.projects.updateCacheConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.publishers = {};

    this.projects.publishers.models = {};
    this.projects.publishers.models.enableModel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/{+name}:enableModel', 'POST', apiParams, clientConfig);

    this.projects.modelGardenEula = {};
    this.projects.modelGardenEula.check = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelGardenEula:check', 'POST', apiParams, clientConfig);
    this.projects.modelGardenEula.accept = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelGardenEula:accept', 'POST', apiParams, clientConfig);

    this.projects.locations = {};
    this.projects.locations.asyncRetrieveContexts = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:asyncRetrieveContexts', 'POST', apiParams, clientConfig);
    this.projects.locations.getRagEngineConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.deploy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+destination}:deploy', 'POST', apiParams, clientConfig);
    this.projects.locations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/locations', 'GET', apiParams, clientConfig);
    this.projects.locations.retrieveContexts = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:retrieveContexts', 'POST', apiParams, clientConfig);
    this.projects.locations.generateUserScenarios = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}:generateUserScenarios', 'POST', apiParams, clientConfig);
    this.projects.locations.augmentPrompt = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:augmentPrompt', 'POST', apiParams, clientConfig);
    this.projects.locations.corroborateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:corroborateContent', 'POST', apiParams, clientConfig);
    this.projects.locations.updateSemanticGovernancePolicyEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.evaluateDataset = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}:evaluateDataset', 'POST', apiParams, clientConfig);
    this.projects.locations.getSemanticGovernancePolicyEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.generateInstanceRubrics = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}:generateInstanceRubrics', 'POST', apiParams, clientConfig);
    this.projects.locations.askContexts = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:askContexts', 'POST', apiParams, clientConfig);
    this.projects.locations.generateSyntheticData = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}:generateSyntheticData', 'POST', apiParams, clientConfig);
    this.projects.locations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluateInstances = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}:evaluateInstances', 'POST', apiParams, clientConfig);
    this.projects.locations.deployPublisherModel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+destination}:deployPublisherModel', 'POST', apiParams, clientConfig);
    this.projects.locations.recommendSpec = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:recommendSpec', 'POST', apiParams, clientConfig);
    this.projects.locations.updateRagEngineConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.generateLossClusters = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}:generateLossClusters', 'POST', apiParams, clientConfig);

    this.projects.locations.batchPredictionJobs = {};
    this.projects.locations.batchPredictionJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/batchPredictionJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.batchPredictionJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/batchPredictionJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.batchPredictionJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.batchPredictionJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.batchPredictionJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.modelDevelopmentSessions = {};

    this.projects.locations.modelDevelopmentSessions.operations = {};
    this.projects.locations.modelDevelopmentSessions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.modelDevelopmentSessions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.modelDevelopmentSessions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.modelDevelopmentSessions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.modelDevelopmentSessions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.extensions = {};
    this.projects.locations.extensions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.extensions.query = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:query', 'POST', apiParams, clientConfig);
    this.projects.locations.extensions.import = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/extensions:import', 'POST', apiParams, clientConfig);
    this.projects.locations.extensions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/extensions', 'GET', apiParams, clientConfig);
    this.projects.locations.extensions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.extensions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.extensions.execute = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:execute', 'POST', apiParams, clientConfig);

    this.projects.locations.extensions.operations = {};
    this.projects.locations.extensions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.extensions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.extensions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.extensions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.extensions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.edgeDevices = {};

    this.projects.locations.edgeDevices.operations = {};
    this.projects.locations.edgeDevices.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.edgeDevices.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.edgeDevices.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.edgeDevices.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.edgeDevices.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.deploymentResourcePools = {};
    this.projects.locations.deploymentResourcePools.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/deploymentResourcePools', 'POST', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/deploymentResourcePools', 'GET', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.queryDeployedModels = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+deploymentResourcePool}:queryDeployedModels', 'GET', apiParams, clientConfig);

    this.projects.locations.deploymentResourcePools.operations = {};
    this.projects.locations.deploymentResourcePools.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.deploymentResourcePools.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.indexEndpoints = {};
    this.projects.locations.indexEndpoints.readIndexDatapoints = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+indexEndpoint}:readIndexDatapoints', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/indexEndpoints', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.mutateDeployedIndex = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+indexEndpoint}:mutateDeployedIndex', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.deployIndex = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+indexEndpoint}:deployIndex', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/indexEndpoints', 'GET', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.findNeighbors = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+indexEndpoint}:findNeighbors', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.undeployIndex = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+indexEndpoint}:undeployIndex', 'POST', apiParams, clientConfig);

    this.projects.locations.indexEndpoints.operations = {};
    this.projects.locations.indexEndpoints.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.indexEndpoints.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.taskStores = {};

    this.projects.locations.taskStores.a2aTaskRecords = {};
    this.projects.locations.taskStores.a2aTaskRecords.appendEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:appendEvents', 'POST', apiParams, clientConfig);
    this.projects.locations.taskStores.a2aTaskRecords.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.taskStores.a2aTaskRecords.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.taskStores.a2aTaskRecords.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/a2aTaskRecords', 'POST', apiParams, clientConfig);
    this.projects.locations.taskStores.a2aTaskRecords.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/a2aTaskRecords', 'GET', apiParams, clientConfig);

    this.projects.locations.taskStores.a2aTaskRecords.events = {};
    this.projects.locations.taskStores.a2aTaskRecords.events.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/events', 'GET', apiParams, clientConfig);

    this.projects.locations.taskStores.operations = {};
    this.projects.locations.taskStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.taskStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.taskStores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.taskStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.taskStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.semanticGovernancePolicies = {};
    this.projects.locations.semanticGovernancePolicies.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/semanticGovernancePolicies', 'GET', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/semanticGovernancePolicies', 'POST', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.semanticGovernancePolicies.operations = {};
    this.projects.locations.semanticGovernancePolicies.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicies.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.detectors = {};
    this.projects.locations.detectors.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/detectors', 'GET', apiParams, clientConfig);
    this.projects.locations.detectors.listRevisions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:listRevisions', 'GET', apiParams, clientConfig);
    this.projects.locations.detectors.disable = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:disable', 'POST', apiParams, clientConfig);
    this.projects.locations.detectors.enable = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:enable', 'POST', apiParams, clientConfig);
    this.projects.locations.detectors.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.detectors.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.detectors.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/detectors', 'POST', apiParams, clientConfig);
    this.projects.locations.detectors.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.models = {};
    this.projects.locations.models.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.models.upload = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/models:upload', 'POST', apiParams, clientConfig);
    this.projects.locations.models.listVersions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:listVersions', 'GET', apiParams, clientConfig);
    this.projects.locations.models.mergeVersionAliases = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:mergeVersionAliases', 'POST', apiParams, clientConfig);
    this.projects.locations.models.updateExplanationDataset = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:updateExplanationDataset', 'POST', apiParams, clientConfig);
    this.projects.locations.models.listCheckpoints = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:listCheckpoints', 'GET', apiParams, clientConfig);
    this.projects.locations.models.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.models.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.models.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/models', 'GET', apiParams, clientConfig);
    this.projects.locations.models.copy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/models:copy', 'POST', apiParams, clientConfig);
    this.projects.locations.models.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.models.export = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:export', 'POST', apiParams, clientConfig);
    this.projects.locations.models.deleteVersion = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:deleteVersion', 'DELETE', apiParams, clientConfig);
    this.projects.locations.models.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.models.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.models.operations = {};
    this.projects.locations.models.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.models.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.models.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.models.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.models.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.models.evaluations = {};
    this.projects.locations.models.evaluations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.models.evaluations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluations', 'GET', apiParams, clientConfig);
    this.projects.locations.models.evaluations.import = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluations:import', 'POST', apiParams, clientConfig);

    this.projects.locations.models.evaluations.slices = {};
    this.projects.locations.models.evaluations.slices.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.models.evaluations.slices.batchImport = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:batchImport', 'POST', apiParams, clientConfig);
    this.projects.locations.models.evaluations.slices.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/slices', 'GET', apiParams, clientConfig);

    this.projects.locations.models.evaluations.operations = {};
    this.projects.locations.models.evaluations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.models.evaluations.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.models.evaluations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.models.evaluations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.models.evaluations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.notebookRuntimeTemplates = {};
    this.projects.locations.notebookRuntimeTemplates.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookRuntimeTemplates', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.setDefault = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookRuntimeTemplates:setDefault', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookRuntimeTemplates', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.notebookRuntimeTemplates.operations = {};
    this.projects.locations.notebookRuntimeTemplates.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.notebookRuntimeTemplates.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.apps = {};

    this.projects.locations.apps.operations = {};
    this.projects.locations.apps.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.apps.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.apps.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.apps.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.monitoredAgents = {};
    this.projects.locations.monitoredAgents.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/monitoredAgents', 'GET', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.clearTrainingData = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:clearTrainingData', 'POST', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.enable = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:enable', 'POST', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.disable = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:disable', 'POST', apiParams, clientConfig);

    this.projects.locations.monitoredAgents.analyzedSessions = {};
    this.projects.locations.monitoredAgents.analyzedSessions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.analyzedSessions.aggregate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/analyzedSessions:aggregate', 'GET', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.analyzedSessions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/analyzedSessions', 'GET', apiParams, clientConfig);

    this.projects.locations.monitoredAgents.analyzedSessions.analyzedInvocations = {};
    this.projects.locations.monitoredAgents.analyzedSessions.analyzedInvocations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.monitoredAgents.analyzedSessions.analyzedInvocations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/analyzedInvocations', 'GET', apiParams, clientConfig);

    this.projects.locations.metadataStores = {};
    this.projects.locations.metadataStores.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/metadataStores', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/metadataStores', 'POST', apiParams, clientConfig);

    this.projects.locations.metadataStores.operations = {};
    this.projects.locations.metadataStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.metadataStores.executions = {};
    this.projects.locations.metadataStores.executions.addExecutionEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+execution}:addExecutionEvents', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.queryExecutionInputsAndOutputs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+execution}:queryExecutionInputsAndOutputs', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/executions', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/executions:purge', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/executions', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.metadataStores.executions.operations = {};
    this.projects.locations.metadataStores.executions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.executions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.metadataStores.artifacts = {};
    this.projects.locations.metadataStores.artifacts.queryArtifactLineageSubgraph = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+artifact}:queryArtifactLineageSubgraph', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:purge', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts', 'POST', apiParams, clientConfig);

    this.projects.locations.metadataStores.artifacts.operations = {};
    this.projects.locations.metadataStores.artifacts.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.artifacts.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.metadataStores.contexts = {};
    this.projects.locations.metadataStores.contexts.addContextArtifactsAndExecutions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+context}:addContextArtifactsAndExecutions', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/contexts', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.queryContextLineageSubgraph = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+context}:queryContextLineageSubgraph', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.addContextChildren = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+context}:addContextChildren', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/contexts:purge', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.removeContextChildren = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+context}:removeContextChildren', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/contexts', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.metadataStores.contexts.operations = {};
    this.projects.locations.metadataStores.contexts.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.contexts.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.metadataStores.metadataSchemas = {};
    this.projects.locations.metadataStores.metadataSchemas.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/metadataSchemas', 'POST', apiParams, clientConfig);
    this.projects.locations.metadataStores.metadataSchemas.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/metadataSchemas', 'GET', apiParams, clientConfig);
    this.projects.locations.metadataStores.metadataSchemas.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.agents = {};
    this.projects.locations.agents.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.agents.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.search = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/agents:search', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/agents', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/agents', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.agents.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);

    this.projects.locations.agents.tasks = {};
    this.projects.locations.agents.tasks.downloadArtifact = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:downloadArtifact', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.uploadArtifact = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:uploadArtifact', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.agents.tasks.fetchEnvironmentIceConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:fetchEnvironmentIceConfig', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.steer = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:steer', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.releaseEnvironmentControl = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:releaseEnvironmentControl', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.cancelLro = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancelLro', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.agents.tasks.readMcpAppResource = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:readMcpAppResource', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.acquireEnvironmentControl = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:acquireEnvironmentControl', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tasks', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.sendEnvironmentIceCandidates = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:sendEnvironmentIceCandidates', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:stream', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.listEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:listEvents', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.upload = async (apiParams = {}, clientConfig = {}) => {
      // If apiParams.media is provided, use the upload path; otherwise, use the standard path.
      const path = apiParams.media ? '/upload/v1beta1/{+name}:upload' : 'v1beta1/{+name}:upload';
      return this._makeRequest(path, 'POST', apiParams, clientConfig);
    };
    this.projects.locations.agents.tasks.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tasks', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.deleteArtifact = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:deleteArtifact', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.download = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:download', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.listArtifacts = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:listArtifacts', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.suspend = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:suspend', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.callMcpTool = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:callMcpTool', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.sendEnvironmentSdpOffer = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}:sendEnvironmentSdpOffer', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.resume = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:resume', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.agents.tasks.artifacts = {};
    this.projects.locations.agents.tasks.artifacts.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.artifacts.remove = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:remove', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.artifacts.add = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}/artifacts:add', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.tasks.artifacts.preview = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:preview', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.tasks.artifacts.move = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:move', 'POST', apiParams, clientConfig);

    this.projects.locations.agents.operations = {};
    this.projects.locations.agents.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.agents.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.agents.interactions = {};
    this.projects.locations.agents.interactions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.agents.interactions.artifacts = {};
    this.projects.locations.agents.interactions.artifacts.add = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+task}/artifacts:add', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.interactions.artifacts.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.interactions.artifacts.preview = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:preview', 'GET', apiParams, clientConfig);
    this.projects.locations.agents.interactions.artifacts.move = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:move', 'POST', apiParams, clientConfig);
    this.projects.locations.agents.interactions.artifacts.remove = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:remove', 'POST', apiParams, clientConfig);

    this.projects.locations.featurestores = {};
    this.projects.locations.featurestores.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featurestores', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.batchReadFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featurestore}:batchReadFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.searchFeatures = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+location}/featurestores:searchFeatures', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featurestores.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featurestores', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.featurestores.operations = {};
    this.projects.locations.featurestores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featurestores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.featurestores.entityTypes = {};
    this.projects.locations.featurestores.entityTypes.deleteFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+entityType}:deleteFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.readFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+entityType}:readFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/entityTypes', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.streamingReadFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+entityType}:streamingReadFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/entityTypes', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.writeFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+entityType}:writeFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.exportFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+entityType}:exportFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.importFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+entityType}:importFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);

    this.projects.locations.featurestores.entityTypes.features = {};
    this.projects.locations.featurestores.entityTypes.features.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/features', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/features', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/features:batchCreate', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.featurestores.entityTypes.features.operations = {};
    this.projects.locations.featurestores.entityTypes.features.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.features.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.featurestores.entityTypes.operations = {};
    this.projects.locations.featurestores.entityTypes.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.featurestores.entityTypes.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.decisions = {};
    this.projects.locations.decisions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/decisions:create', 'POST', apiParams, clientConfig);

    this.projects.locations.endpoints = {};
    this.projects.locations.endpoints.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.predictLongRunning = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predictLongRunning', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.countTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:countTokens', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.computeTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:computeTokens', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/endpoints', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/endpoints', 'GET', apiParams, clientConfig);
    this.projects.locations.endpoints.undeployModel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:undeployModel', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.endpoints.mutateDeployedModel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:mutateDeployedModel', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.explain = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:explain', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.streamGenerateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:streamGenerateContent', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.directPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:directPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.update = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:update', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.rawPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:rawPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.fetchPredictOperation = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:fetchPredictOperation', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.directRawPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:directRawPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.endpoints.deployModel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:deployModel', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.endpoints.predict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predict', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.streamRawPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:streamRawPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.generateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:generateContent', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.serverStreamingPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:serverStreamingPredict', 'POST', apiParams, clientConfig);

    this.projects.locations.endpoints.responses = {};
    this.projects.locations.endpoints.responses.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.endpoints.responses.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.endpoints.invoke = {};
    this.projects.locations.endpoints.invoke.invoke = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/invoke/{+invokeId}', 'POST', apiParams, clientConfig);

    this.projects.locations.endpoints.openapi = {};
    this.projects.locations.endpoints.openapi.embeddings = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/embeddings', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.openapi.completions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/completions', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.openapi.responses = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/responses', 'POST', apiParams, clientConfig);

    this.projects.locations.endpoints.chat = {};
    this.projects.locations.endpoints.chat.completions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/chat/completions', 'POST', apiParams, clientConfig);

    this.projects.locations.endpoints.deployedModels = {};

    this.projects.locations.endpoints.deployedModels.invoke = {};
    this.projects.locations.endpoints.deployedModels.invoke.invoke = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/deployedModels/{deployedModelId}/invoke/{+invokeId}', 'POST', apiParams, clientConfig);

    this.projects.locations.endpoints.operations = {};
    this.projects.locations.endpoints.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.endpoints.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.endpoints.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.endpoints.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.endpoints.google = {};

    this.projects.locations.endpoints.google.science = {};
    this.projects.locations.endpoints.google.science.inference = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/science/inference', 'POST', apiParams, clientConfig);

    this.projects.locations.evaluationItems = {};
    this.projects.locations.evaluationItems.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationItems.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationItems.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationItems', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationItems.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationItems', 'POST', apiParams, clientConfig);

    this.projects.locations.evaluationItems.revisions = {};
    this.projects.locations.evaluationItems.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.evaluationItems.operations = {};
    this.projects.locations.evaluationItems.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationItems.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationItems.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationItems.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.featureOnlineStores = {};
    this.projects.locations.featureOnlineStores.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureOnlineStores', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureOnlineStores', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);

    this.projects.locations.featureOnlineStores.operations = {};
    this.projects.locations.featureOnlineStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.featureOnlineStores.featureViews = {};
    this.projects.locations.featureOnlineStores.featureViews.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.searchNearestEntities = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featureView}:searchNearestEntities', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.generateFetchAccessToken = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featureView}:generateFetchAccessToken', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureViews', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureViews', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.sync = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featureView}:sync', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.fetchFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featureView}:fetchFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.streamingFetchFeatureValues = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featureView}:streamingFetchFeatureValues', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.directWrite = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+featureView}:directWrite', 'POST', apiParams, clientConfig);

    this.projects.locations.featureOnlineStores.featureViews.featureViewSyncs = {};
    this.projects.locations.featureOnlineStores.featureViews.featureViewSyncs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.featureViewSyncs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureViewSyncs', 'GET', apiParams, clientConfig);

    this.projects.locations.featureOnlineStores.featureViews.operations = {};
    this.projects.locations.featureOnlineStores.featureViews.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.featureOnlineStores.featureViews.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.tensorboards = {};
    this.projects.locations.tensorboards.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.tensorboards.readUsage = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboard}:readUsage', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tensorboards', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.batchRead = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboard}:batchRead', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.readSize = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboard}:readSize', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tensorboards', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.tensorboards.operations = {};
    this.projects.locations.tensorboards.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.tensorboards.experiments = {};
    this.projects.locations.tensorboards.experiments.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/experiments', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:batchCreate', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/experiments', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.write = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboardExperiment}:write', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.tensorboards.experiments.operations = {};
    this.projects.locations.tensorboards.experiments.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.tensorboards.experiments.runs = {};
    this.projects.locations.tensorboards.experiments.runs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/runs', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.write = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboardRun}:write', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/runs', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/runs:batchCreate', 'POST', apiParams, clientConfig);

    this.projects.locations.tensorboards.experiments.runs.timeSeries = {};
    this.projects.locations.tensorboards.experiments.runs.timeSeries.readBlobData = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+timeSeries}:readBlobData', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.read = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboardTimeSeries}:read', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/timeSeries', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/timeSeries', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.exportTensorboardTimeSeries = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+tensorboardTimeSeries}:exportTensorboardTimeSeries', 'POST', apiParams, clientConfig);

    this.projects.locations.tensorboards.experiments.runs.timeSeries.operations = {};
    this.projects.locations.tensorboards.experiments.runs.timeSeries.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.timeSeries.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.tensorboards.experiments.runs.operations = {};
    this.projects.locations.tensorboards.experiments.runs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.tensorboards.experiments.runs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.modelDeploymentMonitoringJobs = {};
    this.projects.locations.modelDeploymentMonitoringJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelDeploymentMonitoringJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.resume = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:resume', 'POST', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelDeploymentMonitoringJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.pause = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:pause', 'POST', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.searchModelDeploymentMonitoringStatsAnomalies = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+modelDeploymentMonitoringJob}:searchModelDeploymentMonitoringStatsAnomalies', 'POST', apiParams, clientConfig);

    this.projects.locations.modelDeploymentMonitoringJobs.operations = {};
    this.projects.locations.modelDeploymentMonitoringJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.modelDeploymentMonitoringJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.tuningJobs = {};
    this.projects.locations.tuningJobs.rebaseTunedModel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tuningJobs:rebaseTunedModel', 'POST', apiParams, clientConfig);
    this.projects.locations.tuningJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tuningJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.tuningJobs.validateReinforcementTuningReward = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tuningJobs:validateReinforcementTuningReward', 'POST', apiParams, clientConfig);
    this.projects.locations.tuningJobs.processData = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tuningJobs:processData', 'POST', apiParams, clientConfig);
    this.projects.locations.tuningJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tuningJobs.optimizePrompt = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tuningJobs:optimizePrompt', 'POST', apiParams, clientConfig);
    this.projects.locations.tuningJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tuningJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.tuningJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.tuningJobs.operations = {};
    this.projects.locations.tuningJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.tuningJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.tuningJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.tuningJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.studies = {};
    this.projects.locations.studies.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.studies.lookup = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/studies:lookup', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/studies', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.studies.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/studies', 'GET', apiParams, clientConfig);

    this.projects.locations.studies.trials = {};
    this.projects.locations.studies.trials.addTrialMeasurement = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+trialName}:addTrialMeasurement', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.studies.trials.checkTrialEarlyStoppingState = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+trialName}:checkTrialEarlyStoppingState', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.suggest = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/trials:suggest', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.complete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:complete', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/trials', 'GET', apiParams, clientConfig);
    this.projects.locations.studies.trials.listOptimalTrials = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/trials:listOptimalTrials', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.stop = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:stop', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.studies.trials.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/trials', 'POST', apiParams, clientConfig);

    this.projects.locations.studies.trials.operations = {};
    this.projects.locations.studies.trials.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.studies.trials.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.studies.trials.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.trials.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.studies.operations = {};
    this.projects.locations.studies.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.studies.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.studies.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.studies.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.modelMonitors = {};
    this.projects.locations.modelMonitors.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.modelMonitors.searchModelMonitoringStats = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+modelMonitor}:searchModelMonitoringStats', 'POST', apiParams, clientConfig);
    this.projects.locations.modelMonitors.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelMonitors', 'GET', apiParams, clientConfig);
    this.projects.locations.modelMonitors.searchModelMonitoringAlerts = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+modelMonitor}:searchModelMonitoringAlerts', 'POST', apiParams, clientConfig);
    this.projects.locations.modelMonitors.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.modelMonitors.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.modelMonitors.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelMonitors', 'POST', apiParams, clientConfig);

    this.projects.locations.modelMonitors.modelMonitoringJobs = {};
    this.projects.locations.modelMonitors.modelMonitoringJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.modelMonitors.modelMonitoringJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.modelMonitors.modelMonitoringJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelMonitoringJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.modelMonitors.modelMonitoringJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/modelMonitoringJobs', 'POST', apiParams, clientConfig);

    this.projects.locations.modelMonitors.operations = {};
    this.projects.locations.modelMonitors.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.modelMonitors.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.modelMonitors.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.modelMonitors.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.modelMonitors.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.cachedContents = {};
    this.projects.locations.cachedContents.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.cachedContents.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/cachedContents', 'POST', apiParams, clientConfig);
    this.projects.locations.cachedContents.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/cachedContents', 'GET', apiParams, clientConfig);
    this.projects.locations.cachedContents.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.cachedContents.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.datasets = {};
    this.projects.locations.datasets.assess = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:assess', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/datasets', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.import = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:import', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/datasets', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.assemble = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:assemble', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.export = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:export', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.datasets.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.searchDataItems = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+dataset}:searchDataItems', 'GET', apiParams, clientConfig);

    this.projects.locations.datasets.annotationSpecs = {};
    this.projects.locations.datasets.annotationSpecs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.datasets.annotationSpecs.operations = {};
    this.projects.locations.datasets.annotationSpecs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.annotationSpecs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.annotationSpecs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.annotationSpecs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.annotationSpecs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.datasets.dataItems = {};
    this.projects.locations.datasets.dataItems.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/dataItems', 'GET', apiParams, clientConfig);

    this.projects.locations.datasets.dataItems.annotations = {};
    this.projects.locations.datasets.dataItems.annotations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/annotations', 'GET', apiParams, clientConfig);

    this.projects.locations.datasets.dataItems.annotations.operations = {};
    this.projects.locations.datasets.dataItems.annotations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.annotations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.annotations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.annotations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.annotations.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.datasets.dataItems.operations = {};
    this.projects.locations.datasets.dataItems.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.dataItems.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.datasets.savedQueries = {};
    this.projects.locations.datasets.savedQueries.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.savedQueries.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/savedQueries', 'GET', apiParams, clientConfig);

    this.projects.locations.datasets.savedQueries.operations = {};
    this.projects.locations.datasets.savedQueries.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.savedQueries.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.savedQueries.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.savedQueries.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.savedQueries.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.datasets.operations = {};
    this.projects.locations.datasets.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.datasets.datasetVersions = {};
    this.projects.locations.datasets.datasetVersions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.datasets.datasetVersions.restore = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:restore', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.datasetVersions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/datasetVersions', 'GET', apiParams, clientConfig);
    this.projects.locations.datasets.datasetVersions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.datasets.datasetVersions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/datasetVersions', 'POST', apiParams, clientConfig);
    this.projects.locations.datasets.datasetVersions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.indexes = {};
    this.projects.locations.indexes.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/indexes', 'POST', apiParams, clientConfig);
    this.projects.locations.indexes.upsertDatapoints = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+index}:upsertDatapoints', 'POST', apiParams, clientConfig);
    this.projects.locations.indexes.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.indexes.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.indexes.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.indexes.import = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:import', 'POST', apiParams, clientConfig);
    this.projects.locations.indexes.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/indexes', 'GET', apiParams, clientConfig);
    this.projects.locations.indexes.removeDatapoints = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+index}:removeDatapoints', 'POST', apiParams, clientConfig);

    this.projects.locations.indexes.operations = {};
    this.projects.locations.indexes.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.indexes.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.indexes.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.indexes.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.indexes.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.evaluationMetrics = {};
    this.projects.locations.evaluationMetrics.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationMetrics', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationMetrics.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationMetrics', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationMetrics.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationMetrics.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.evaluationMetrics.operations = {};
    this.projects.locations.evaluationMetrics.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationMetrics.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationMetrics.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);

    this.projects.locations.trainingPipelines = {};
    this.projects.locations.trainingPipelines.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/trainingPipelines', 'GET', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/trainingPipelines', 'POST', apiParams, clientConfig);

    this.projects.locations.trainingPipelines.operations = {};
    this.projects.locations.trainingPipelines.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.trainingPipelines.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.semanticGovernancePolicyEngine = {};
    this.projects.locations.semanticGovernancePolicyEngine.deprovision = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:deprovision', 'POST', apiParams, clientConfig);

    this.projects.locations.tasks = {};
    this.projects.locations.tasks.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/tasks', 'GET', apiParams, clientConfig);
    this.projects.locations.tasks.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.backtests = {};
    this.projects.locations.backtests.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.backtests.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/backtests', 'GET', apiParams, clientConfig);
    this.projects.locations.backtests.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/backtests', 'POST', apiParams, clientConfig);

    this.projects.locations.evaluationSets = {};
    this.projects.locations.evaluationSets.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationSets', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationSets.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationSets.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.evaluationSets.import = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationSets:import', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationSets.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationSets.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationSets', 'GET', apiParams, clientConfig);

    this.projects.locations.evaluationSets.operations = {};
    this.projects.locations.evaluationSets.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationSets.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationSets.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationSets.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.evaluationSets.revisions = {};
    this.projects.locations.evaluationSets.revisions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationSets.revisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationSets.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationSets.revisions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.hyperparameterTuningJobs = {};
    this.projects.locations.hyperparameterTuningJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/hyperparameterTuningJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/hyperparameterTuningJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.hyperparameterTuningJobs.operations = {};
    this.projects.locations.hyperparameterTuningJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.hyperparameterTuningJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.migratableResources = {};
    this.projects.locations.migratableResources.batchMigrate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/migratableResources:batchMigrate', 'POST', apiParams, clientConfig);
    this.projects.locations.migratableResources.search = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/migratableResources:search', 'POST', apiParams, clientConfig);

    this.projects.locations.migratableResources.operations = {};
    this.projects.locations.migratableResources.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.migratableResources.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.migratableResources.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.migratableResources.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.migratableResources.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.customJobs = {};
    this.projects.locations.customJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.customJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/customJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.customJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.customJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.customJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/customJobs', 'GET', apiParams, clientConfig);

    this.projects.locations.customJobs.operations = {};
    this.projects.locations.customJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.customJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.customJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.customJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.customJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.agentAnomalyDetectionScopes = {};
    this.projects.locations.agentAnomalyDetectionScopes.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.agentAnomalyDetectionScopes.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.agentAnomalyDetectionScopes.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/agentAnomalyDetectionScopes', 'GET', apiParams, clientConfig);
    this.projects.locations.agentAnomalyDetectionScopes.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/agentAnomalyDetectionScopes', 'POST', apiParams, clientConfig);

    this.projects.locations.ragEngineConfig = {};

    this.projects.locations.ragEngineConfig.operations = {};
    this.projects.locations.ragEngineConfig.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragEngineConfig.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.ragEngineConfig.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.ragEngineConfig.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.ragEngineConfig.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.servingProfiles = {};
    this.projects.locations.servingProfiles.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/servingProfiles', 'GET', apiParams, clientConfig);
    this.projects.locations.servingProfiles.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.servingProfiles.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.servingProfiles.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/servingProfiles', 'POST', apiParams, clientConfig);
    this.projects.locations.servingProfiles.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.servingProfiles.operations = {};
    this.projects.locations.servingProfiles.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.servingProfiles.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.servingProfiles.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.servingProfiles.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.servingProfiles.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.exampleStores = {};
    this.projects.locations.exampleStores.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/exampleStores:create', 'POST', apiParams, clientConfig);
    this.projects.locations.exampleStores.fetchExamples = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+exampleStore}:fetchExamples', 'POST', apiParams, clientConfig);
    this.projects.locations.exampleStores.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/exampleStores', 'GET', apiParams, clientConfig);
    this.projects.locations.exampleStores.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.exampleStores.upsertExamples = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+exampleStore}:upsertExamples', 'POST', apiParams, clientConfig);
    this.projects.locations.exampleStores.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.exampleStores.searchExamples = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+exampleStore}:searchExamples', 'POST', apiParams, clientConfig);
    this.projects.locations.exampleStores.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.exampleStores.removeExamples = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+exampleStore}:removeExamples', 'POST', apiParams, clientConfig);

    this.projects.locations.exampleStores.operations = {};
    this.projects.locations.exampleStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.exampleStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.exampleStores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.exampleStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.exampleStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.nasJobs = {};
    this.projects.locations.nasJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/nasJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.nasJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.nasJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/nasJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.nasJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.nasJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.nasJobs.nasTrialDetails = {};
    this.projects.locations.nasJobs.nasTrialDetails.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.nasJobs.nasTrialDetails.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/nasTrialDetails', 'GET', apiParams, clientConfig);

    this.projects.locations.featureGroups = {};
    this.projects.locations.featureGroups.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featureGroups.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureGroups', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureGroups', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.featureGroups.featureMonitors = {};
    this.projects.locations.featureGroups.featureMonitors.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureMonitors', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureMonitors', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.featureGroups.featureMonitors.featureMonitorJobs = {};
    this.projects.locations.featureGroups.featureMonitors.featureMonitorJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.featureMonitorJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureMonitorJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.featureMonitorJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/featureMonitorJobs', 'GET', apiParams, clientConfig);

    this.projects.locations.featureGroups.featureMonitors.operations = {};
    this.projects.locations.featureGroups.featureMonitors.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.featureMonitors.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.featureGroups.features = {};
    this.projects.locations.featureGroups.features.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/features', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/features:batchCreate', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/features', 'POST', apiParams, clientConfig);

    this.projects.locations.featureGroups.features.operations = {};
    this.projects.locations.featureGroups.features.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.featureGroups.features.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.featureGroups.operations = {};
    this.projects.locations.featureGroups.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.featureGroups.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.featureGroups.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.voices = {};
    this.projects.locations.voices.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:delete', 'DELETE', apiParams, clientConfig);
    this.projects.locations.voices.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:get', 'GET', apiParams, clientConfig);
    this.projects.locations.voices.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/voices:list', 'GET', apiParams, clientConfig);
    this.projects.locations.voices.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/voices:create', 'POST', apiParams, clientConfig);

    this.projects.locations.memoryBanks = {};
    this.projects.locations.memoryBanks.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.memoryBanks.retrieveScopes = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:retrieveScopes', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memoryBanks', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.ingestEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}:ingestEvents', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memoryBanks', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.memoryBanks.memories = {};
    this.projects.locations.memoryBanks.memories.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.retrieve = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieve', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.rollback = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:rollback', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:purge', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:generate', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.retrieveProfiles = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieveProfiles', 'POST', apiParams, clientConfig);

    this.projects.locations.memoryBanks.memories.operations = {};
    this.projects.locations.memoryBanks.memories.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.memoryBanks.memories.revisions = {};
    this.projects.locations.memoryBanks.memories.revisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.memories.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.memoryBanks.operations = {};
    this.projects.locations.memoryBanks.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.memoryBanks.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.memoryBanks.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.memoryBanks.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.ragCorpora = {};
    this.projects.locations.ragCorpora.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.ragCorpora.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.ragCorpora.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragCorpora', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragCorpora', 'POST', apiParams, clientConfig);

    this.projects.locations.ragCorpora.operations = {};
    this.projects.locations.ragCorpora.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.ragCorpora.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.ragCorpora.ragFiles = {};
    this.projects.locations.ragCorpora.ragFiles.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragFiles', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.import = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragFiles:import', 'POST', apiParams, clientConfig);

    this.projects.locations.ragCorpora.ragFiles.ragMetadata = {};
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragMetadata:batchCreate', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.batchDelete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragMetadata:batchDelete', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragMetadata', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragMetadata', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.ragMetadata.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.ragCorpora.ragFiles.operations = {};
    this.projects.locations.ragCorpora.ragFiles.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragFiles.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.ragCorpora.ragDataSchemas = {};
    this.projects.locations.ragCorpora.ragDataSchemas.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragDataSchemas:batchCreate', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragDataSchemas.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragDataSchemas.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragDataSchemas', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragDataSchemas.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragDataSchemas.batchDelete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragDataSchemas:batchDelete', 'POST', apiParams, clientConfig);
    this.projects.locations.ragCorpora.ragDataSchemas.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/ragDataSchemas', 'GET', apiParams, clientConfig);

    this.projects.locations.collaborativeProjects = {};
    this.projects.locations.collaborativeProjects.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/collaborativeProjects', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/collaborativeProjects', 'GET', apiParams, clientConfig);

    this.projects.locations.collaborativeProjects.operations = {};
    this.projects.locations.collaborativeProjects.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.collaborativeProjects.artifacts = {};
    this.projects.locations.collaborativeProjects.artifacts.preview = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:preview', 'GET', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.artifacts.remove = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts:remove', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.artifacts.add = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+collaborativeProject}/artifacts:add', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.artifacts.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/artifacts', 'GET', apiParams, clientConfig);

    this.projects.locations.collaborativeProjects.memories = {};
    this.projects.locations.collaborativeProjects.memories.undelete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:undelete', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'GET', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.batchGet = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:batchGet', 'GET', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.batchDelete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:batchDelete', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.batchUpdate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:batchUpdate', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.batchCreate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:batchCreate', 'POST', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.collaborativeProjects.memories.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'POST', apiParams, clientConfig);

    this.projects.locations.pipelineJobs = {};
    this.projects.locations.pipelineJobs.batchDelete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/pipelineJobs:batchDelete', 'POST', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/pipelineJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/pipelineJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.batchCancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/pipelineJobs:batchCancel', 'POST', apiParams, clientConfig);

    this.projects.locations.pipelineJobs.operations = {};
    this.projects.locations.pipelineJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.pipelineJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.schedules = {};
    this.projects.locations.schedules.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.schedules.resume = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:resume', 'POST', apiParams, clientConfig);
    this.projects.locations.schedules.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/schedules', 'POST', apiParams, clientConfig);
    this.projects.locations.schedules.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/schedules', 'GET', apiParams, clientConfig);
    this.projects.locations.schedules.pause = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:pause', 'POST', apiParams, clientConfig);
    this.projects.locations.schedules.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.schedules.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.schedules.operations = {};
    this.projects.locations.schedules.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.schedules.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.schedules.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.schedules.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.schedules.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.extensionControllers = {};

    this.projects.locations.extensionControllers.operations = {};
    this.projects.locations.extensionControllers.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.extensionControllers.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.extensionControllers.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.extensionControllers.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.extensionControllers.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.specialistPools = {};
    this.projects.locations.specialistPools.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.specialistPools.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/specialistPools', 'GET', apiParams, clientConfig);
    this.projects.locations.specialistPools.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/specialistPools', 'POST', apiParams, clientConfig);
    this.projects.locations.specialistPools.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.specialistPools.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.specialistPools.operations = {};
    this.projects.locations.specialistPools.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.specialistPools.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.specialistPools.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.specialistPools.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.specialistPools.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.persistentResources = {};
    this.projects.locations.persistentResources.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.persistentResources.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.persistentResources.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/persistentResources', 'POST', apiParams, clientConfig);
    this.projects.locations.persistentResources.reboot = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:reboot', 'POST', apiParams, clientConfig);
    this.projects.locations.persistentResources.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/persistentResources', 'GET', apiParams, clientConfig);
    this.projects.locations.persistentResources.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.persistentResources.operations = {};
    this.projects.locations.persistentResources.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.persistentResources.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.persistentResources.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.persistentResources.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.persistentResources.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.evaluationExperiments = {};
    this.projects.locations.evaluationExperiments.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationExperiments.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationExperiments.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationExperiments', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationExperiments.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.evaluationExperiments.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationExperiments', 'GET', apiParams, clientConfig);

    this.projects.locations.operations = {};
    this.projects.locations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.notebookExecutionJobs = {};
    this.projects.locations.notebookExecutionJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookExecutionJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.reportEvent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:reportEvent', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.generateAccessToken = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:generateAccessToken', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookExecutionJobs', 'POST', apiParams, clientConfig);

    this.projects.locations.notebookExecutionJobs.operations = {};
    this.projects.locations.notebookExecutionJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookExecutionJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.environments = {};

    this.projects.locations.environments.operations = {};
    this.projects.locations.environments.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.semanticGovernancePolicySets = {};

    this.projects.locations.semanticGovernancePolicySets.operations = {};
    this.projects.locations.semanticGovernancePolicySets.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicySets.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicySets.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicySets.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.semanticGovernancePolicySets.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.interactions = {};
    this.projects.locations.interactions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.interactions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/projects/{projectsId}/locations/{locationsId}/interactions:create', 'POST', apiParams, clientConfig);
    this.projects.locations.interactions.createStream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/projects/{projectsId}/locations/{locationsId}/interactions:createStream', 'POST', apiParams, clientConfig);

    this.projects.locations.dataLabelingJobs = {};
    this.projects.locations.dataLabelingJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/dataLabelingJobs', 'POST', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/dataLabelingJobs', 'GET', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.dataLabelingJobs.operations = {};
    this.projects.locations.dataLabelingJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.dataLabelingJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.interactionsHttp = {};
    this.projects.locations.interactionsHttp.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.interactionsHttp.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.interactionsHttp.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/interactionsHttp', 'POST', apiParams, clientConfig);

    this.projects.locations.evaluationRuns = {};
    this.projects.locations.evaluationRuns.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationRuns', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/evaluationRuns', 'GET', apiParams, clientConfig);

    this.projects.locations.evaluationRuns.operations = {};
    this.projects.locations.evaluationRuns.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.evaluationRuns.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.skills = {};
    this.projects.locations.skills.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.skills.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/skills', 'POST', apiParams, clientConfig);
    this.projects.locations.skills.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.skills.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.skills.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/skills', 'GET', apiParams, clientConfig);
    this.projects.locations.skills.retrieve = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/skills:retrieve', 'GET', apiParams, clientConfig);

    this.projects.locations.skills.operations = {};
    this.projects.locations.skills.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.skills.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.skills.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.skills.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.skills.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.skills.revisions = {};
    this.projects.locations.skills.revisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'GET', apiParams, clientConfig);
    this.projects.locations.skills.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.onlineEvaluators = {};
    this.projects.locations.onlineEvaluators.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/onlineEvaluators', 'POST', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.suspend = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:suspend', 'POST', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/onlineEvaluators', 'GET', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.activate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:activate', 'POST', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.onlineEvaluators.operations = {};
    this.projects.locations.onlineEvaluators.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.onlineEvaluators.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.publishers = {};

    this.projects.locations.publishers.files = {};
    this.projects.locations.publishers.files.download = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/content', 'GET', apiParams, clientConfig);
    this.projects.locations.publishers.files.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.publishers.files.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/publishers/{publishersId}/files', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.files.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.publishers.files.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/publishers/{publishersId}/files', 'GET', apiParams, clientConfig);

    this.projects.locations.publishers.v1 = {};
    this.projects.locations.publishers.v1.responses = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/v1/responses', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.v1.decisions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/v1/decisions', 'POST', apiParams, clientConfig);

    this.projects.locations.publishers.v1.responses = {};
    this.projects.locations.publishers.v1.responses.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.publishers.v1.responses.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.publishers.v1.responses.compact = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/v1/responses/compact', 'POST', apiParams, clientConfig);

    this.projects.locations.publishers.models = {};
    this.projects.locations.publishers.models.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.predictLongRunning = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predictLongRunning', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.countTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:countTokens', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.fetchPredictOperation = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:fetchPredictOperation', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.setPublisherModelConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:setPublisherModelConfig', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.batchEmbedContents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:batchEmbedContents', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.rawPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:rawPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.predict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predict', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.fetchPublisherModelConfig = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:fetchPublisherModelConfig', 'GET', apiParams, clientConfig);
    this.projects.locations.publishers.models.serverStreamingPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:serverStreamingPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.embedContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:embedContent', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.generateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:generateContent', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.streamGenerateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:streamGenerateContent', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.computeTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:computeTokens', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.streamRawPredict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:streamRawPredict', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.export = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/{+name}:export', 'POST', apiParams, clientConfig);
    this.projects.locations.publishers.models.detectContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:detectContent', 'POST', apiParams, clientConfig);

    this.projects.locations.publishers.models.invoke = {};
    this.projects.locations.publishers.models.invoke.invoke = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/invoke/{+invokeId}', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines = {};
    this.projects.locations.reasoningEngines.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/reasoningEngines', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.streamQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:streamQuery', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/reasoningEngines', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.setIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:setIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.cancelAsyncQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancelAsyncQuery', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.testIamPermissions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:testIamPermissions', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.asyncQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:asyncQuery', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.query = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:query', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.getIamPolicy = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+resource}:getIamPolicy', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.executeCode = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:executeCode', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.feedbackEntries = {};
    this.projects.locations.reasoningEngines.feedbackEntries.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/feedbackEntries', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.getFeedbackContext = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.updateFeedbackContext = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/feedbackEntries', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.feedbackEntries.operations = {};
    this.projects.locations.reasoningEngines.feedbackEntries.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.feedbackEntries.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sessions = {};
    this.projects.locations.reasoningEngines.sessions.compact = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:compact', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sessions', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.appendEvent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:appendEvent', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sessions', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sessions.events = {};
    this.projects.locations.reasoningEngines.sessions.events.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/events', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sessions.operations = {};
    this.projects.locations.reasoningEngines.sessions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sessions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates = {};
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironmentTemplates', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironmentTemplates', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.operations = {};
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentTemplates.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.operations = {};
    this.projects.locations.reasoningEngines.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sandboxEnvironments = {};
    this.projects.locations.reasoningEngines.sandboxEnvironments.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironments', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.execute = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:execute', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.snapshot = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:snapshot', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.authorizeAccess = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:authorizeAccess', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.resume = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:resume', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironments', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.pause = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:pause', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.bidiExecute = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:bidiExecute', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sandboxEnvironments.operations = {};
    this.projects.locations.reasoningEngines.sandboxEnvironments.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironments.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.examples = {};

    this.projects.locations.reasoningEngines.examples.operations = {};
    this.projects.locations.reasoningEngines.examples.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.examples.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.examples.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.examples.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots = {};
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/sandboxEnvironmentSnapshots', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.operations = {};
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.sandboxEnvironmentSnapshots.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.memories = {};
    this.projects.locations.reasoningEngines.memories.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.retrieve = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieve', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.rollback = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:rollback', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.retrieveProfiles = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:retrieveProfiles', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.generate = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:generate', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.purge = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:purge', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.ingestEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories:ingestEvents', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/memories', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.memories.revisions = {};
    this.projects.locations.reasoningEngines.memories.revisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.revisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/revisions', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.memories.operations = {};
    this.projects.locations.reasoningEngines.memories.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.memories.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2aTasks = {};
    this.projects.locations.reasoningEngines.a2aTasks.appendEvents = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:appendEvents', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2aTasks.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2aTasks.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2aTasks.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/a2aTasks', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2aTasks.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/a2aTasks', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2aTasks.events = {};
    this.projects.locations.reasoningEngines.a2aTasks.events.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/events', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a = {};
    this.projects.locations.reasoningEngines.a2a.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.tasks = {};
    this.projects.locations.reasoningEngines.a2a.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.tasks.pushNotificationConfigs = {};
    this.projects.locations.reasoningEngines.a2a.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.message = {};
    this.projects.locations.reasoningEngines.a2a.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.v1 = {};
    this.projects.locations.reasoningEngines.a2a.v1.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.v1.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.v1.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.v1.tasks = {};
    this.projects.locations.reasoningEngines.a2a.v1.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.v1.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.v1.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.v1.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.v1.tasks.pushNotificationConfigs = {};
    this.projects.locations.reasoningEngines.a2a.v1.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.a2a.v1.message = {};
    this.projects.locations.reasoningEngines.a2a.v1.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.a2a.v1.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.streamQuery = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:streamQuery', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/runtimeRevisions', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.query = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:query', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.operations = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1 = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.extendedAgentCard = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.card = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks.pushNotificationConfigs = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.message = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.v1.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks.subscribe = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:subscribe', 'GET', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks.pushNotificationConfigs = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks.pushNotificationConfigs = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.tasks.pushNotificationConfigs.a2aGetReasoningEngine = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}', 'GET', apiParams, clientConfig);

    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.message = {};
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.message.stream = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:stream', 'POST', apiParams, clientConfig);
    this.projects.locations.reasoningEngines.runtimeRevisions.a2a.message.send = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/a2a/{+a2aEndpoint}:send', 'POST', apiParams, clientConfig);

    this.projects.locations.notebookRuntimes = {};
    this.projects.locations.notebookRuntimes.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookRuntimes', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.reportEvent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:reportEvent', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.generateAccessToken = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:generateAccessToken', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.stop = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:stop', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.assign = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/notebookRuntimes:assign', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.upgrade = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:upgrade', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.start = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:start', 'POST', apiParams, clientConfig);

    this.projects.locations.notebookRuntimes.operations = {};
    this.projects.locations.notebookRuntimes.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.projects.locations.notebookRuntimes.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.featurestores = {};

    this.featurestores.entityTypes = {};

    this.featurestores.entityTypes.features = {};

    this.featurestores.entityTypes.features.operations = {};
    this.featurestores.entityTypes.features.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featurestores.entityTypes.features.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.featurestores.entityTypes.features.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.featurestores.entityTypes.features.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.featurestores.entityTypes.features.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.featurestores.entityTypes.operations = {};
    this.featurestores.entityTypes.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.featurestores.entityTypes.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featurestores.entityTypes.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.featurestores.entityTypes.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.featurestores.entityTypes.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.featurestores.operations = {};
    this.featurestores.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.featurestores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featurestores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.featurestores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.featurestores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.publishers = {};

    this.publishers.models = {};
    this.publishers.models.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.publishers.models.streamGenerateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:streamGenerateContent', 'POST', apiParams, clientConfig);
    this.publishers.models.fetchPredictOperation = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:fetchPredictOperation', 'POST', apiParams, clientConfig);
    this.publishers.models.predict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predict', 'POST', apiParams, clientConfig);
    this.publishers.models.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/models', 'GET', apiParams, clientConfig);
    this.publishers.models.countTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:countTokens', 'POST', apiParams, clientConfig);
    this.publishers.models.predictLongRunning = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predictLongRunning', 'POST', apiParams, clientConfig);
    this.publishers.models.generateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:generateContent', 'POST', apiParams, clientConfig);
    this.publishers.models.computeTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:computeTokens', 'POST', apiParams, clientConfig);

    this.agents = {};

    this.agents.operations = {};
    this.agents.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.agents.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.agents.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.agents.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.agents.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.evaluationRuns = {};

    this.evaluationRuns.operations = {};
    this.evaluationRuns.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.evaluationRuns.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.evaluationRuns.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.evaluationRuns.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.indexes = {};

    this.indexes.operations = {};
    this.indexes.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.indexes.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.indexes.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.indexes.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.indexes.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.extensionControllers = {};

    this.extensionControllers.operations = {};
    this.extensionControllers.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.extensionControllers.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.extensionControllers.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.extensionControllers.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.extensionControllers.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.modelMonitors = {};

    this.modelMonitors.operations = {};
    this.modelMonitors.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.modelMonitors.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.modelMonitors.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.modelMonitors.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.modelMonitors.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.endpoints = {};
    this.endpoints.generateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:generateContent', 'POST', apiParams, clientConfig);
    this.endpoints.streamGenerateContent = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+model}:streamGenerateContent', 'POST', apiParams, clientConfig);
    this.endpoints.computeTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:computeTokens', 'POST', apiParams, clientConfig);
    this.endpoints.predict = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predict', 'POST', apiParams, clientConfig);
    this.endpoints.predictLongRunning = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:predictLongRunning', 'POST', apiParams, clientConfig);
    this.endpoints.fetchPredictOperation = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:fetchPredictOperation', 'POST', apiParams, clientConfig);
    this.endpoints.countTokens = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}:countTokens', 'POST', apiParams, clientConfig);

    this.endpoints.operations = {};
    this.endpoints.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.endpoints.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.endpoints.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.endpoints.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.endpoints.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.endpoints.chat = {};
    this.endpoints.chat.completions = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+endpoint}/chat/completions', 'POST', apiParams, clientConfig);

    this.batchPredictionJobs = {};
    this.batchPredictionJobs.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/batchPredictionJobs', 'POST', apiParams, clientConfig);
    this.batchPredictionJobs.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.batchPredictionJobs.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/batchPredictionJobs', 'GET', apiParams, clientConfig);

    this.operations = {};
    this.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/operations', 'GET', apiParams, clientConfig);
    this.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.studies = {};

    this.studies.trials = {};

    this.studies.trials.operations = {};
    this.studies.trials.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.studies.trials.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.studies.trials.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.studies.trials.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.studies.trials.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.studies.operations = {};
    this.studies.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.studies.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.studies.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.studies.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.studies.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.hyperparameterTuningJobs = {};

    this.hyperparameterTuningJobs.operations = {};
    this.hyperparameterTuningJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.hyperparameterTuningJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.hyperparameterTuningJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.hyperparameterTuningJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.hyperparameterTuningJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.notebookExecutionJobs = {};

    this.notebookExecutionJobs.operations = {};
    this.notebookExecutionJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.notebookExecutionJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.notebookExecutionJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.notebookExecutionJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.notebookExecutionJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.tensorboards = {};

    this.tensorboards.operations = {};
    this.tensorboards.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.tensorboards.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.tensorboards.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.tensorboards.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.tensorboards.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.tensorboards.experiments = {};

    this.tensorboards.experiments.runs = {};

    this.tensorboards.experiments.runs.timeSeries = {};

    this.tensorboards.experiments.runs.timeSeries.operations = {};
    this.tensorboards.experiments.runs.timeSeries.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.tensorboards.experiments.runs.timeSeries.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.tensorboards.experiments.runs.timeSeries.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.tensorboards.experiments.runs.timeSeries.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.tensorboards.experiments.runs.timeSeries.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.tensorboards.experiments.runs.operations = {};
    this.tensorboards.experiments.runs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.tensorboards.experiments.runs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.tensorboards.experiments.runs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.tensorboards.experiments.runs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.tensorboards.experiments.runs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.tensorboards.experiments.operations = {};
    this.tensorboards.experiments.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.tensorboards.experiments.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.tensorboards.experiments.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.tensorboards.experiments.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.tensorboards.experiments.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.edgeDevices = {};

    this.edgeDevices.operations = {};
    this.edgeDevices.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.edgeDevices.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.edgeDevices.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.edgeDevices.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.edgeDevices.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.datasets = {};
    this.datasets.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.datasets.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/datasets', 'POST', apiParams, clientConfig);
    this.datasets.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/datasets', 'GET', apiParams, clientConfig);
    this.datasets.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.datasets.datasetVersions = {};
    this.datasets.datasetVersions.patch = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'PATCH', apiParams, clientConfig);
    this.datasets.datasetVersions.create = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/datasetVersions', 'POST', apiParams, clientConfig);
    this.datasets.datasetVersions.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.datasets.datasetVersions.restore = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:restore', 'GET', apiParams, clientConfig);
    this.datasets.datasetVersions.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.datasetVersions.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+parent}/datasetVersions', 'GET', apiParams, clientConfig);

    this.datasets.savedQueries = {};

    this.datasets.savedQueries.operations = {};
    this.datasets.savedQueries.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.savedQueries.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.datasets.savedQueries.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.datasets.savedQueries.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.datasets.savedQueries.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.datasets.operations = {};
    this.datasets.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.datasets.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.datasets.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.datasets.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.datasets.annotationSpecs = {};

    this.datasets.annotationSpecs.operations = {};
    this.datasets.annotationSpecs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.annotationSpecs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.datasets.annotationSpecs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.datasets.annotationSpecs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.datasets.annotationSpecs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.datasets.dataItems = {};

    this.datasets.dataItems.annotations = {};

    this.datasets.dataItems.annotations.operations = {};
    this.datasets.dataItems.annotations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.datasets.dataItems.annotations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.dataItems.annotations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.datasets.dataItems.annotations.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.datasets.dataItems.annotations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.datasets.dataItems.operations = {};
    this.datasets.dataItems.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.datasets.dataItems.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.datasets.dataItems.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.datasets.dataItems.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.datasets.dataItems.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.collaborativeProjects = {};

    this.collaborativeProjects.operations = {};
    this.collaborativeProjects.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.collaborativeProjects.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.collaborativeProjects.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.collaborativeProjects.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.modelDeploymentMonitoringJobs = {};

    this.modelDeploymentMonitoringJobs.operations = {};
    this.modelDeploymentMonitoringJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.modelDeploymentMonitoringJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.modelDeploymentMonitoringJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.modelDeploymentMonitoringJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.modelDeploymentMonitoringJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.ragCorpora = {};

    this.ragCorpora.ragFiles = {};

    this.ragCorpora.ragFiles.operations = {};
    this.ragCorpora.ragFiles.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.ragCorpora.ragFiles.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.ragCorpora.ragFiles.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.ragCorpora.ragFiles.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.ragCorpora.ragFiles.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.ragCorpora.operations = {};
    this.ragCorpora.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.ragCorpora.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.ragCorpora.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.ragCorpora.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.ragCorpora.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.ragEngineConfig = {};

    this.ragEngineConfig.operations = {};
    this.ragEngineConfig.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.ragEngineConfig.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.ragEngineConfig.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.ragEngineConfig.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.ragEngineConfig.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.servingProfiles = {};

    this.servingProfiles.operations = {};
    this.servingProfiles.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.servingProfiles.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.servingProfiles.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.servingProfiles.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.servingProfiles.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.apps = {};

    this.apps.operations = {};
    this.apps.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.apps.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.apps.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.apps.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.apps.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.evaluationMetrics = {};

    this.evaluationMetrics.operations = {};
    this.evaluationMetrics.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.evaluationMetrics.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.evaluationMetrics.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.trainingPipelines = {};

    this.trainingPipelines.operations = {};
    this.trainingPipelines.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.trainingPipelines.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.trainingPipelines.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.trainingPipelines.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.trainingPipelines.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.models = {};

    this.models.evaluations = {};

    this.models.evaluations.operations = {};
    this.models.evaluations.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.models.evaluations.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.models.evaluations.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.models.evaluations.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.models.evaluations.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.models.operations = {};
    this.models.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.models.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.models.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.models.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.models.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);

    this.customJobs = {};

    this.customJobs.operations = {};
    this.customJobs.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.customJobs.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.customJobs.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.customJobs.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.customJobs.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);

    this.evaluationSets = {};

    this.evaluationSets.operations = {};
    this.evaluationSets.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.evaluationSets.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.evaluationSets.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.evaluationSets.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.specialistPools = {};

    this.specialistPools.operations = {};
    this.specialistPools.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
    this.specialistPools.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.specialistPools.operations.cancel = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:cancel', 'POST', apiParams, clientConfig);
    this.specialistPools.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.specialistPools.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);

    this.featureOnlineStores = {};

    this.featureOnlineStores.operations = {};
    this.featureOnlineStores.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featureOnlineStores.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.featureOnlineStores.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.featureOnlineStores.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);

    this.featureOnlineStores.featureViews = {};

    this.featureOnlineStores.featureViews.operations = {};
    this.featureOnlineStores.featureViews.operations.delete = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'DELETE', apiParams, clientConfig);
    this.featureOnlineStores.featureViews.operations.list = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}/operations', 'GET', apiParams, clientConfig);
    this.featureOnlineStores.featureViews.operations.wait = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}:wait', 'POST', apiParams, clientConfig);
    this.featureOnlineStores.featureViews.operations.get = async (apiParams = {}, clientConfig = {}) => this._makeRequest('v1beta1/{+name}', 'GET', apiParams, clientConfig);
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
