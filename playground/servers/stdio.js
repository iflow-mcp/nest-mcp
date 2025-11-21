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
const src_1 = require("../../src");
const greeting_tool_1 = require("../resources/greeting.tool");
const greeting_resource_1 = require("../resources/greeting.resource");
const greeting_prompt_1 = require("../resources/greeting.prompt");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            src_1.McpModule.forRoot({
                name: 'playground-stdio-server',
                version: '0.0.1',
                transport: src_1.McpTransportType.STDIO,
            }),
        ],
        providers: [greeting_tool_1.GreetingTool, greeting_prompt_1.GreetingPrompt, greeting_resource_1.GreetingResource],
    })
], AppModule);
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(AppModule, {
        logger: false,
    });
    return app.close();
}
void bootstrap();
//# sourceMappingURL=stdio.js.map