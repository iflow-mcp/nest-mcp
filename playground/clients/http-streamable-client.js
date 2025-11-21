"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/client/index.js");
const streamableHttp_js_1 = require("@modelcontextprotocol/sdk/client/streamableHttp.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
async function main() {
    const client = new index_js_1.Client({
        name: 'example-client',
        version: '1.0.0',
    });
    const transport = new streamableHttp_js_1.StreamableHTTPClientTransport(new URL('http://localhost:3030/mcp'));
    client.setNotificationHandler(types_js_1.LoggingMessageNotificationSchema, (notification) => {
        console.log(`Notification received: ${notification.params.level} - ${notification.params.data}`);
    });
    client.setNotificationHandler(types_js_1.ResourceListChangedNotificationSchema, async (_) => {
        console.log(`Resource list changed notification received!`);
        const resourcesRequest = {
            method: 'resources/list',
            params: {},
        };
        const resourcesResult = await client.request(resourcesRequest, types_js_1.ListResourcesResultSchema);
        console.log('Available resources count:', resourcesResult.resources.length);
    });
    await client.connect(transport);
    console.log('Connected to MCP server');
    await listTools(client);
    await callGreetTool(client);
    console.log('\nKeeping connection open to receive notifications. Press Ctrl+C to exit.');
}
async function listTools(client) {
    try {
        const toolsRequest = {
            method: 'tools/list',
            params: {},
        };
        const toolsResult = await client.request(toolsRequest, types_js_1.ListToolsResultSchema);
        console.log('Available tools: ', toolsResult.tools);
        if (toolsResult.tools.length === 0) {
            console.log('No tools available from the server');
        }
    }
    catch (error) {
        console.log(`Tools not supported by this server (${error})`);
        return;
    }
}
async function callGreetTool(client) {
    try {
        const greetRequest = {
            method: 'tools/call',
            params: {
                name: 'hello-world',
                arguments: { name: 'MCP User' },
            },
        };
        const greetResult = await client.request(greetRequest, types_js_1.CallToolResultSchema, {
            onprogress: (progress) => {
                console.log(`Progress: ${progress.progress}`);
            },
        });
        console.log('Greeting result:', greetResult.content[0].text);
    }
    catch (error) {
        console.log(`Error calling greet tool: ${error}`);
    }
}
main().catch((error) => {
    console.error('Error running MCP client:', error);
    process.exit(1);
});
//# sourceMappingURL=http-streamable-client.js.map