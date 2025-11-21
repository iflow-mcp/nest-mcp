"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/client/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/client/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
async function main() {
    const client = new index_js_1.Client({
        name: 'example-client',
        version: '1.0.0',
    });
    const transport = new stdio_js_1.StdioClientTransport({
        command: 'ts-node-dev',
        args: ['--respawn', 'playground/servers/stdio.ts'],
    });
    await client.connect(transport);
    console.log('Connected to MCP server stdio');
    await listTools(client);
    await callGreetingTools(client);
    await listPrompts(client);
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
async function listPrompts(client) {
    try {
        const promptsRequest = {
            method: 'prompts/list',
            params: {},
        };
        const promptsResult = await client.request(promptsRequest, types_js_1.ListPromptsResultSchema);
        console.log('Available prompts: ', promptsResult.prompts);
    }
    catch (error) {
        console.log(`Prompts not supported by this server (${error})`);
        return;
    }
}
async function callGreetingTools(client) {
    try {
        const resultWorld = await client.callTool({ name: 'greet-world', arguments: {} }, undefined, {
            onprogress: (p) => {
                if (typeof p?.progress === 'number')
                    console.log(`[greet-world] progress: ${p.progress}/${p.total ?? 100}`);
            },
        });
        console.log('[greet-world] result:', resultWorld?.content?.[0]?.text ?? resultWorld);
    }
    catch (error) {
        console.log(`[greet-world] error: ${error}`);
    }
    try {
        const resultUser = await client.callTool({ name: 'greet-user', arguments: { name: 'MCP User', language: 'en' } }, undefined, {
            onprogress: (p) => {
                if (typeof p?.progress === 'number')
                    console.log(`[greet-user] progress: ${p.progress}/${p.total ?? 100}`);
            },
        });
        console.log('[greet-user] result:', resultUser?.content?.[0]?.text ?? resultUser);
    }
    catch (error) {
        console.log(`[greet-user] error: ${error}`);
    }
    try {
        const resultStructured = await client.callTool({
            name: 'greet-user-structured',
            arguments: { name: 'MCP User', language: 'es' },
        }, undefined, {
            onprogress: (p) => {
                if (typeof p?.progress === 'number')
                    console.log(`[greet-user-structured] progress: ${p.progress}/${p.total ?? 100}`);
            },
        });
        if (resultStructured?.structuredContent) {
            console.log('[greet-user-structured] structuredContent:', resultStructured.structuredContent);
        }
        console.log('[greet-user-structured] content:', resultStructured?.content?.[0]?.text ?? resultStructured);
    }
    catch (error) {
        console.log(`[greet-user-structured] error: ${error}`);
    }
}
main().catch((error) => {
    console.error('Error running MCP client:', error);
    process.exit(1);
});
//# sourceMappingURL=stdio-client.js.map