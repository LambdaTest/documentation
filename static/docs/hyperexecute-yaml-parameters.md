# HyperExecute YAML

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

The **HyperExecute YAML** file serves as the foundational component for test execution within the HyperExecute Platform. The subsequent list enumerates the diverse configuration options supported by HyperExecute YAML, providing you with the flexibility to tailor test execution according to the specific requirements of your project.

**On-premise deployments**
On-prem runs Linux and Windows only, so `mac` values do not apply, and `testDiscovery` must use `mode: remote`. See the [On-Premise User Guide](https://www.testmuai.com/support/docs/hyperexecute-on-premise-user-guide/#step-4-prepare-your-yaml).

## Mandatory Parameters

| Key | Type | Description|
|-----|------|------------|
| [version](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#version) | String | The version of HyperExecute YAML you are using. |
| [runson](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#runson) | _linux_, _mac_, or _win_ | The OS on which you will run your Test. Can provide [`${matrix.os}`](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#matrix) as well to run a multi OS job.|
| [pre](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#pre) | List of Strings | The actions that are performed before test execution. |

## AutoSplit Mode Parameters

| Key | Type | Description|
|-----|------|------------|
| [autosplit](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#autosplit) | Boolean | Autosplit utilizes an AI-based algorithm to intelligently distribute your discovered tests among concurrent virtual machines (VMs). It takes into account the previous test runs and statuses to achieve the most optimal distribution of tests. By doing so, it maximizes the efficiency and effectiveness of your test execution process.  Default value is `false`. |
| [concurrency](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#concurrency) | Integer | Indicates the number of concurrent sessions on HyperExecute. |
| [testDiscovery](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testdiscovery) | Map  | This key is used to locate or discover relevant tests via class names, filters, file names, etc. |
| [testRunnerCommand](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) | String | A command used to run a single test entity in isolation.This entity could be a file , module, feature or scenario. |

## Matrix Mode Parameters

| Key | Type | Description|
|-----|------|------------|
| [matrix](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#matrix) | String | A matrix allows you to create multiple tasks by performing variable substitutions in a single job definition. |
| [combineTasksInMatrixMode](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#combinetasksinmatrixmode) | Boolean | This flag is passed in matrix mode to run the (matrix-multiplied) combinations as scenarios in the specified number of HyperExecute machines, instead of 1 machine per matrix-combination.|
| [testSuites](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testsuites) | String | A command to run the tests that were mentioned in the scenario key for matrix based test execution. |

## Hybrid Mode Parameters

| Key | Type | Description|
|-----|------|------------|
| [parallelism](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#parallelism) | Integer | Parallelism defines number VMs to be spawned in case of [`hybrid`](https://www.testmuai.com/support/docs/hyperexecute-hybrid-strategy/) mode, if the user is not defining the parallelism then he must define platform specific parallelism (win , mac and linux). If both are defined the preference will be given to platform base parallelism |
| [macParallelism](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#platform-specific-parallelism---macparallelism-winparallelism-and-linuxparallelism) | Integer | It defines number of mac VM to be spawned for job. |
| [winParallelism](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#platform-specific-parallelism---macparallelism-winparallelism-and-linuxparallelism) | Integer | It defines number of win VM to be spawned for job. |
| [linuxParallelism](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#platform-specific-parallelism---macparallelism-winparallelism-and-linuxparallelism) | Integer | It defines number of linux VM to be spawned for job. |
| [testRunnerCommand](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) | String | A command used to run a single test entity in isolation.This entity could be a file , module, feature or scenario. |
| [macTestRunnerCommand](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#platform-specific-testrunnercommand) | String | Test runner command for MAC. |
| [winTestRunnerCommand](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#platform-specific-testrunnercommand) | String | Test runner command for Windows. |
| [linuxTestRunnerCommand](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#platform-specific-testrunnercommand) | String | Test runner command for Linux. |

## Basic Parameters

| Key | Type | Description|
|-----|------|------------|
| [cacheKey](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cachekey) | String | File which can be used to generate unique key for cache. Example : package.json |
| [cacheDirectories](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cachedirectories) | List of Strings | Dependency directories that are cached to improve the test execution speed. |
| [env](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#env) | Map | No | Here we can define all the env variables for VM , we can even refer all the key stored in vault by using syntax like `${{ .secrets.KeyName }}`.|
| [runtime](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#runtime) | Map | Install any dependent language/framework with any specific version. |
| [retryOnFailure](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#retryonfailure) | Boolean | If set to true, then it will retry tests based on `maxRetries` key as defined below.  Default value is `false`. |
| [maxRetries](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#maxretries) | Integer | The maximum number of times your scenarios can be retried.  If `retryOnFailure` is true then Default value will be 2. Value Range 1 to 5.|
| [post](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#post) | List of Strings | The actions that are performed after test execution. |
| [report](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#report) | Boolean | To generate the test report at the end of the job using the framework generated reports, set this value to true. We also need to set partialReports for generating report |
| [partialReports](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#report) | Map | Configurations related to generate report. |
| [errorCategorizedOnFailureOnly](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#errorcategorizedonfailureonly) | Boolean | Control the behavior of error categorization generated on your tests|
|[errorCategorizedReport](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#errorcategorizedreport) | Map, Boolean | Generate a RCA report for your failed tests.|
| [jobLabel](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#joblabel) | List of Strings | Add tags or labels to jobs. This allows you to search your jobs using the labels or tags assigned to them. |

## Advanced Parameters

### Artifacts

| Key | Type | Description|
|-----|------|------------|
| [mergeArtifacts](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#mergeartifacts) | Boolean | Merge all the artifacts generated by each task. |
| [uploadArtefacts](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#uploadartefacts) | Map | The uploadArtifacts key contains the path and the name of the file which you want to download later as an artifact when job finishes.|
| [captureCSVResult](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#capturecsvresult) | Boolean |If this directive is enabled, it will generate the performance stats artifact having aggregated information for the time taken by Selenium Commands. |
| [skipArtifactStageIfNoTest](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#skipartifactstageifnotest) | Boolean |When enabled, it will mark artifact stage as skipped when there is no selenium/cdp test executed in the task. |
|[linkValidity](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#linkvalidity) | Integer | Customize the duration of validity for report and artifact URLs generated after job completion. |
| [stripParentDirectory](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#stripparentdirectory) | Boolean | When `mergeArtifacts` is true, providing this flag will strip the parent directory from all the downloaded artifacts and place the artifacts in base path. |
| [generateArtifactAfterEveryStage](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#generateartifactaftereverystage)  | Boolean | With this flag `artifacts` will be generated after every `stage`, without this flag artifacts are generated after every task and avoid any overrides for artifacts of the same name. |
| [taskIdentifierInNonConflictingArtifacts](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#taskidentifierinnonconflictingartifacts) | Boolean |This flag when set to **true** specifies that the task ID should be included in the non-conflicting artifacts. |

### Timeout

| Key | Type | Description|
|-----|------|------------|
| [globalTimeout](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#globaltimeout) | Integer | It sets the max duration (1-150 mins) for a HyperExecute job. It terminates a job exceeding this limit. Default is 90 mins, but can be adjusted based on your requirements.|
| [testSuiteTimeout](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testsuitetimeout) | Integer  | It is used to set the timeout on all scenario stages inside a task. If defined, your complete test suite should get executed within this time. Its max value is 150 minutes.|
| [testSuiteStep](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testsuitestep) | Integer | It is used to timeout individual scenario  stages in a task. Each scenario in each task should get completed before this time. |

### Tunnel

| Key | Type | Description|
|-----|------|------------|
| [tunnel](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#tunnel) | Boolean | If set to true , tunnel will be spawn on run time , which connects system where we are running the cli to VM where tests are getting executed. |
| [tunnelOpts](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#tunnelopts) | Map | All the configuration related to tunnel will be mention here. Please note tunnelOpts will work along with either `tunnel` or `tunnelNames`. |
| [tunnelNames](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#tunnelnames) | List of Strings | List of tunnels name which has been registered and running with HyperExecute. |

### Other Advanced Parameters

| Key | Type | Description|
|-----|------|------------|
| [globalPre](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#globalpre) | Map | This flag runs once before all tasks start, used for global setup such as installing dependencies or configuring environments. |
| [globalPost](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#globalpost) | Map | This flag runs once after all tasks finish, used for global cleanup such as removing logs or finalizing reports. |
| [failFast](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#failfast) | Map | Flag to fail a job faster if there are `x` consecutive failures. |
| [differentialUpload](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#differentialupload) | Map | Minimize the time of upload of code. |
| [background](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#background) | Map |It is used to trigger long-running Application Servers tasks like running WebApps or databases |
| [retryOptions](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#retryoptions) | Array | Retries the test case if found specific errors in the logs. |
| [base](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#base) | Map | Inherit the configurations of a base YAML file into your parent file. |
| [sourcePayload](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#sourcepayload) | Map | You can use this to define the source of your test scripts so that the scripts can directly be fetched from your git directly for execution on HyperExecute. |
| [hostsOverride](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#hostsoverride) | List of Maps |If you want to add custom domain mappings in local DNS entry. |
| [frameworkStatusOnly](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#frameworkstatusonly) | Boolean | Set status of scenario based on it’s tests status / remarks. |
| [vars](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#vars) | Map |  Here we define all the variable which can be refer in other parts of yaml. You can use these variables in the YAML file as `${your_variable_name}`. |
| [testRunnerExecutor](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnerexecutor) | String | To switch the test execution from powershell to the command line. |
|[workingDirectory](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#workingdirectory)| Path of Location |This flag determines where test discovery and execution commands operate, including the creation of associated files or directories. |
| [captureScreenRecordingForScenarios](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#capturescreenrecordingforscenarios) | bool |If this key is set to true, the video will be recorded for whole scenario execution |
| [buildConfig](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#buildconfig) | Map | For managing the Hyperlink behaviour. |
| [matrixEnvPrefix](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#matrixenvprefix) | Boolean |This flag is used to prefix env variables with `HE_ENV_` being set when you run a job in "matrix" mode. Default is false. |
| [dynamicAllocation](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#dynamicallocation) | Boolean |This flag dynamically allocate test cases to workers as they become available and ensures that all available resources are used to run tests. |
| [collectLocalGitData](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#collectlocalgitdata) | Boolean |This flag is used to store the git diff data related to the repository used to run HyperExecute Jobs. |
| [smartGrid](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#smartgrid) | Boolean |When enabled, it will reduce the browser setup time in case of windows. |
| [scenarioCommandStatusOnly](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#scenariocommandstatusonly) | Boolean |When enabled, it will mark the scenario as passed even if no test is associated with it or will mark the status of scenario based on the status of the last test executed. |
| [cypress](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cypress) | Boolean |This is required to be true in case user is running Cypress test suite. |
| [cypressOps](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cypressops) | Map |This map is used to pass cypress specific options. |
| [shell](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#shell) | String |Defines the shell on which all your commands should run. |
| [dataJsonPath](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#datajsonpath) | Array of String | DataJsonPaths helps to distribute data over VMs based on different Jsons.|
| [dataJsonBuilder](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#datajsonbuilder) | Array of String | dataJsonBuilder flag reads the data from your specified JSON files for distributed testing scenarios.|
| [strict](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#strict) | Boolean |If strict is set to true in yaml then the variables used in yaml must be present in either vars or environment variables on the user machine. |
| codeDirectory | String |Defines in which directory all of your commands defined in yaml would run. Your code would be downloaded in this directory. |
| [preDirectives](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#predirectives) | Map | Similar to pre with option to retry and specify shell. |
| [postDirectives](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#postdirectives) | Map |Similar to post with option to retry. |
| [alwaysRunPostSteps](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#alwaysrunpoststeps) | Boolean | Execute the Post Steps in every scenario case |
| [cacheTestURL](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cachetesturl) | Boolean |It enables users to cache static test files. |
| [project](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#project) | String | Segregate data at a project/repo level |
| [slackChannel](https://www.testmuai.com/support/docs/hyperexecute-slack-integration/) | String | Allows you to receive notifications of your Job updates directly in your preferred Slack channel. |
| [callbackURL](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#callbackurl) | String | An HTTPS URL that receives one `POST` with the job status and test counts when the job finishes. |
| [afterEachScenario](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#aftereachscenario) | List of Strings | Allows you to trigger your define tasks after each test scenario. |
| [syncStart](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#syncstart) | Map | Ensures all VMs are ready before starting parallel tasks.|
