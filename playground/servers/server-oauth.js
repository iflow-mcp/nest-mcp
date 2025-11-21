"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv = __importStar(require("dotenv"));
require("reflect-metadata");
const src_1 = require("../../src");
const jwt_auth_guard_1 = require("../../src/authz/guards/jwt-auth.guard");
const greeting_prompt_1 = require("../resources/greeting.prompt");
const greeting_resource_1 = require("../resources/greeting.resource");
const greeting_tool_1 = require("../resources/greeting.tool");
dotenv.config();
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            src_1.McpAuthModule.forRoot({
                provider: src_1.GitHubOAuthProvider,
                clientId: process.env.GITHUB_CLIENT_ID,
                clientSecret: process.env.GITHUB_CLIENT_SECRET,
                jwtSecret: process.env.JWT_SECRET,
                serverUrl: process.env.SERVER_URL,
                resource: process.env.SERVER_URL + '/mcp',
                cookieSecure: process.env.NODE_ENV === 'production',
                apiPrefix: 'auth',
                endpoints: {
                    wellKnownAuthorizationServerMetadata: '/.well-known/oauth-authorization-server',
                    wellKnownProtectedResourceMetadata: [
                        '/.well-known/oauth-protected-resource/mcp',
                        '/.well-known/oauth-protected-resource',
                    ],
                },
                disableEndpoints: {
                    wellKnownAuthorizationServerMetadata: false,
                    wellKnownProtectedResourceMetadata: false,
                },
            }),
            src_1.McpModule.forRoot({
                name: 'playground-mcp-server',
                version: '0.0.1',
                guards: [jwt_auth_guard_1.McpAuthJwtGuard],
            }),
        ],
        providers: [greeting_resource_1.GreetingResource, greeting_tool_1.GreetingTool, greeting_prompt_1.GreetingPrompt, jwt_auth_guard_1.McpAuthJwtGuard],
    })
], AppModule);
async function bootstrap() {
    const app = await core_1.NestFactory.create(AppModule);
    app.use((0, cookie_parser_1.default)());
    app.enableCors({
        origin: true,
        credentials: true,
    });
    await app.listen(3030);
    console.log('MCP OAuth Server running on http://localhost:3030');
}
void bootstrap();
//# sourceMappingURL=server-oauth.js.map