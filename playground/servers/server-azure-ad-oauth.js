"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AzureADServerModule = void 0;
exports.bootstrap = bootstrap;
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const mcp_module_1 = require("../../src/mcp/mcp.module");
const interfaces_1 = require("../../src/mcp/interfaces");
const authz_1 = require("../../src/authz");
const greeting_tool_1 = require("../resources/greeting.tool");
const greeting_resource_1 = require("../resources/greeting.resource");
const greeting_prompt_1 = require("../resources/greeting.prompt");
let AzureADServerModule = class AzureADServerModule {
};
exports.AzureADServerModule = AzureADServerModule;
exports.AzureADServerModule = AzureADServerModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mcp_module_1.McpModule.forRoot({
                transport: interfaces_1.McpTransportType.SSE,
                name: 'OAuth Azure AD Server',
                version: '1.0.0',
            }),
            authz_1.McpAuthModule.forRoot({
                provider: authz_1.AzureADOAuthProvider,
                clientId: process.env.AZURE_AD_CLIENT_ID || 'your-azure-app-client-id',
                clientSecret: process.env.AZURE_AD_CLIENT_SECRET || 'your-azure-app-client-secret',
                jwtSecret: process.env.JWT_SECRET || 'super-secret-jwt-key-min-32-characters',
                serverUrl: process.env.SERVER_URL || 'http://localhost:3000',
                resource: process.env.RESOURCE_URL || 'http://localhost:3000/mcp',
                storeConfiguration: {
                    type: 'typeorm',
                    options: {
                        type: 'sqlite',
                        database: 'oauth-azure-ad.db',
                        synchronize: true,
                        logging: false,
                    },
                },
                apiPrefix: 'auth',
                jwtIssuer: process.env.JWT_ISSUER || 'http://localhost:3000',
                jwtAudience: process.env.JWT_AUDIENCE || 'mcp-client',
                jwtAccessTokenExpiresIn: '1d',
                jwtRefreshTokenExpiresIn: '7d',
                cookieSecure: process.env.NODE_ENV === 'production',
                cookieMaxAge: 24 * 60 * 60 * 1000,
                oauthSessionExpiresIn: 15 * 60 * 1000,
                authCodeExpiresIn: 5 * 60 * 1000,
            }),
        ],
        providers: [greeting_tool_1.GreetingTool, greeting_resource_1.GreetingResource, greeting_prompt_1.GreetingPrompt],
    })
], AzureADServerModule);
async function bootstrap() {
    const app = await core_1.NestFactory.create(AzureADServerModule);
    app.enableCors({
        origin: true,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    });
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log('\n🚀 Azure AD OAuth Server started!');
    console.log(`Server: http://localhost:${port}`);
    console.log(`MCP Endpoint: http://localhost:${port}/mcp`);
    console.log('\n📋 OAuth Endpoints:');
    console.log(`  Authorization: http://localhost:${port}/auth/authorize`);
    console.log(`  Token: http://localhost:${port}/auth/token`);
    console.log(`  Callback: http://localhost:${port}/auth/callback`);
    console.log(`  Register: http://localhost:${port}/auth/register`);
    console.log('\n🔍 Well-known Endpoints:');
    console.log(`  Authorization Server: http://localhost:${port}/.well-known/oauth-authorization-server`);
    console.log(`  Protected Resource: http://localhost:${port}/.well-known/oauth-protected-resource`);
    console.log('\n⚙️  Configuration:');
    console.log(`  Provider: Azure AD (Microsoft)`);
    console.log(`  Storage: TypeORM SQLite`);
    console.log(`  Client ID: ${process.env.AZURE_AD_CLIENT_ID || 'Not configured'}`);
    console.log('\n📖 Setup Instructions:');
    console.log('1. Create an Azure AD App Registration at https://portal.azure.com');
    console.log('2. Configure redirect URI: http://localhost:3000/auth/callback');
    console.log('3. Set environment variables:');
    console.log('   - AZURE_AD_CLIENT_ID=<your-client-id>');
    console.log('   - AZURE_AD_CLIENT_SECRET=<your-client-secret>');
    console.log('   - JWT_SECRET=<secure-32-character-secret>');
}
if (require.main === module) {
    bootstrap().catch((error) => {
        console.error('❌ Failed to start Azure AD OAuth server:', error);
        process.exit(1);
    });
}
//# sourceMappingURL=server-azure-ad-oauth.js.map