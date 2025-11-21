"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const mcp_module_1 = require("../../../src/mcp/mcp.module");
const greeting_prompt_1 = require("../../resources/greeting.prompt");
const greeting_resource_1 = require("../../resources/greeting.resource");
const greeting_tool_1 = require("../../resources/greeting.tool");
const sse_controller_1 = require("./sse.controller");
const streamable_http_controller_1 = require("./streamable-http.controller");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mcp_module_1.McpModule.forRoot({
                name: 'advanced-mcp-server',
                version: '1.0.0',
                transport: [],
            }),
        ],
        controllers: [sse_controller_1.SseController, streamable_http_controller_1.StreamableHttpController],
        providers: [greeting_tool_1.GreetingTool, greeting_resource_1.GreetingResource, greeting_prompt_1.GreetingPrompt],
    })
], AppModule);
async function bootstrap() {
    const app = await core_1.NestFactory.create(AppModule);
    const port = process.env.PORT || 3030;
    await app.listen(port);
    console.log(`Advanced MCP server is running on http://localhost:${port}`);
    console.log('Available endpoints:');
    console.log('- GET /sse - SSE connection');
    console.log('- POST /messages - SSE message handling');
    console.log('- POST /mcp - Streamable HTTP (main endpoint)');
    console.log('- GET /mcp - Streamable HTTP SSE stream');
    console.log('- DELETE /mcp - Streamable HTTP session termination');
}
void bootstrap();
//# sourceMappingURL=server-advanced.js.map