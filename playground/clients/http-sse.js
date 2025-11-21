"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/client/index.js");
const sse_js_1 = require("@modelcontextprotocol/sdk/client/sse.js");
async function main() {
    const client = new index_js_1.Client({
        name: 'example-client',
        version: '1.0.0',
    });
    const transport = new sse_js_1.SSEClientTransport(new URL('http://localhost:3030/sse'));
    await client.connect(transport);
    console.log('Connected to MCP server via SSE');
    await listTools(client);
    await callGreetTool(client);
    console.log('\nKeeping connection open to receive notifications. Press Ctrl+C to exit.');
}
async function listTools(client) {
    try {
        const toolsResult = await client.listTools();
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
        const greetResult = await client.callTool({
            name: 'hello-world',
            arguments: { name: 'MCP User' },
        }, undefined, {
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
main()
    .then(() => {
    console.log('Client connected successfully.');
})
    .catch((error) => {
    console.error('Error running MCP client:', error);
    process.exit(1);
});
//# sourceMappingURL=http-sse.js.map