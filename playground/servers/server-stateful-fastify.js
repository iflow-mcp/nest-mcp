#!/usr/bin/env node
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = exports.GreetingTool = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const zod_1 = require("zod");
const src_1 = require("../../src");
const mcp_module_1 = require("../../src/mcp/mcp.module");
let MockUserRepository = class MockUserRepository {
    async findByName(name) {
        return Promise.resolve({
            id: 'user123',
            name: 'Repository User Name ' + name,
            orgMemberships: [
                {
                    orgId: 'org123',
                    organization: {
                        name: 'Repository Org',
                    },
                },
            ],
        });
    }
};
MockUserRepository = __decorate([
    (0, common_1.Injectable)()
], MockUserRepository);
let GreetingTool = class GreetingTool {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async sayHello({ name }, context) {
        const user = await this.userRepository.findByName(name);
        for (let i = 0; i < 5; i++) {
            await new Promise((resolve) => setTimeout(resolve, 100));
            await context.reportProgress({
                progress: (i + 1) * 20,
                total: 100,
            });
        }
        return {
            content: [
                {
                    type: 'text',
                    text: `Hello, ${user.name}! (via Fastify)`,
                },
            ],
        };
    }
};
exports.GreetingTool = GreetingTool;
__decorate([
    (0, src_1.Tool)({
        name: 'hello-world',
        description: 'A sample tool that gets the user by name',
        parameters: zod_1.z.object({
            name: zod_1.z.string().default('World'),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], GreetingTool.prototype, "sayHello", null);
exports.GreetingTool = GreetingTool = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [MockUserRepository])
], GreetingTool);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mcp_module_1.McpModule.forRoot({
                name: 'fastify-mcp-server',
                version: '0.0.1',
                streamableHttp: {
                    statelessMode: false,
                },
            }),
        ],
        providers: [GreetingTool, MockUserRepository],
    })
], AppModule);
async function bootstrap() {
    let app;
    let framework = 'Express (default)';
    try {
        const fastifyPlatform = await import('@nestjs/platform-fastify');
        const adapter = new fastifyPlatform.FastifyAdapter();
        app = await core_1.NestFactory.create(AppModule, adapter);
        framework = 'Fastify';
    }
    catch (error) {
        console.warn('Fastify not available, falling back to Express. Install @nestjs/platform-fastify to use Fastify.');
        app = await core_1.NestFactory.create(AppModule);
        app.enableCors({
            origin: true,
            credentials: true,
        });
    }
    const port = 3030;
    console.log(`🚀 Starting MCP server on port ${port}`);
    console.log(`📡 MCP endpoint available at: http://localhost:${port}/mcp`);
    console.log(`🔧 Framework: ${framework}`);
    console.log('');
    console.log('To test with Fastify:');
    console.log('1. Install: npm install @nestjs/platform-fastify @fastify/cors');
    console.log('2. Restart the server');
    await app.listen(port, '0.0.0.0');
    console.log(`MCP server is running on http://localhost:${port}`);
}
bootstrap().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
//# sourceMappingURL=server-stateful-fastify.js.map