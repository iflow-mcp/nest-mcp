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
exports.GreetingTool = void 0;
const common_1 = require("@nestjs/common");
const src_1 = require("../../src");
const zod_1 = require("zod");
const informalGreetings = {
    en: 'Hey',
    es: 'Qué tal',
    fr: 'Salut',
    de: 'Hi',
    it: 'Ciao',
    pt: 'Oi',
    ja: 'やあ',
    ko: '안녕',
    zh: '嗨',
};
const languageNames = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    pt: 'Portuguese',
    ja: 'Japanese',
    ko: 'Korean',
    zh: 'Chinese',
};
let GreetingTool = class GreetingTool {
    constructor() { }
    async greetLoggedInUser(args, context, request) {
        let name;
        if (request.user && typeof request.user === 'object') {
            name =
                request.user.displayName || request.user.username || request.user.name;
        }
        if (!name) {
            return {
                content: [
                    {
                        type: 'text',
                        text: 'Error: No logged-in user found in the request.',
                    },
                ],
            };
        }
        return `Hello, ${name}!`;
    }
    greetWorld() {
        console.log('greet world called');
        return 'Hello, World!';
    }
    async sayHello({ name, language }, context, request) {
        const greetingWord = informalGreetings[language] || informalGreetings['en'];
        const greeting = `${greetingWord}, ${name}!`;
        const totalSteps = 5;
        for (let i = 0; i < totalSteps; i++) {
            await new Promise((resolve) => setTimeout(resolve, 100));
            await context.reportProgress({
                progress: (i + 1) * 20,
                total: 100,
            });
        }
        return greeting;
    }
    async sayHelloElicitation({ name }, context, request) {
        try {
            const res = context.mcpServer.server.getClientCapabilities();
            if (!res?.elicitation) {
                const result = {
                    content: [
                        {
                            type: 'text',
                            text: 'Elicitation is not supported by the client. Thus this tool cannot be used.',
                        },
                    ],
                };
                return result;
            }
            const response = await context.mcpServer.server.elicitInput({
                message: 'Please select your preferred language',
                requestedSchema: {
                    type: 'object',
                    properties: {
                        language: {
                            type: 'string',
                            enum: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ja', 'ko', 'zh'],
                            description: 'Your preferred language for the greeting',
                        },
                    },
                },
            });
            let selectedLanguage = 'en';
            switch (response.action) {
                case 'accept': {
                    selectedLanguage = response?.content?.language || 'en';
                    break;
                }
                case 'decline':
                case 'cancel':
                    selectedLanguage = 'en';
                    break;
                default:
                    selectedLanguage = 'en';
            }
            const greetingWord = informalGreetings[selectedLanguage] || informalGreetings['en'];
            const greeting = `${greetingWord}, ${name}!`;
            const result = {
                content: [{ type: 'text', text: greeting }],
            };
            return result;
        }
        catch (error) {
            const result = {
                content: [{ type: 'text', text: `Error: ${error.message}` }],
            };
            return result;
        }
    }
    async sayHelloStructured({ name, language }, context, request) {
        if (!name || !language) {
            console.log('[greeting.tool.ts] Exiting sayHelloStructured (missing args)');
            return {
                content: [
                    {
                        type: 'text',
                        text: 'Error: Missing required parameters name and language.',
                    },
                ],
            };
        }
        const greetingWord = informalGreetings[language] || informalGreetings['en'];
        const languageName = languageNames[language] || languageNames['en'];
        const greeting = `${greetingWord}, ${name}!`;
        const structuredContent = {
            greeting,
            language: language || 'en',
            languageName,
        };
        const result = {
            structuredContent,
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(structuredContent, null, 2),
                },
            ],
        };
        return result;
    }
};
exports.GreetingTool = GreetingTool;
__decorate([
    (0, src_1.Tool)({
        name: 'greet-logged-in-user',
        description: 'Greets the currently logged-in user using their name from the request',
        annotations: {
            title: 'Greet Logged-in User Tool',
            destructiveHint: false,
            readOnlyHint: true,
            idempotentHint: true,
            openWorldHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], GreetingTool.prototype, "greetLoggedInUser", null);
__decorate([
    (0, src_1.Tool)({
        name: 'greet-world',
        description: 'Returns a simple Hello, World! message',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GreetingTool.prototype, "greetWorld", null);
__decorate([
    (0, src_1.Tool)({
        name: 'greet-user',
        description: "Returns a personalized greeting in the user's preferred language",
        parameters: zod_1.z.object({
            name: zod_1.z
                .string()
                .describe('The name of the person to greet')
                .nonempty('Name is required'),
            language: zod_1.z
                .string()
                .describe('Language code (e.g., "en", "es", "fr", "de")')
                .nonempty('Language is required'),
        }),
        annotations: {
            title: 'Multi-language Greeting Tool',
            destructiveHint: false,
            readOnlyHint: true,
            idempotentHint: true,
            openWorldHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], GreetingTool.prototype, "sayHello", null);
__decorate([
    (0, src_1.Tool)({
        name: 'greet-user-interactive',
        description: 'Returns a personalized greeting with interactive language selection',
        parameters: zod_1.z.object({
            name: zod_1.z.string().describe('The first name of the person to greet'),
        }),
        annotations: {
            title: 'Interactive Greeting Tool',
            destructiveHint: false,
            readOnlyHint: true,
            idempotentHint: true,
            openWorldHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], GreetingTool.prototype, "sayHelloElicitation", null);
__decorate([
    (0, src_1.Tool)({
        name: 'greet-user-structured',
        description: 'Returns a structured greeting message with language metadata',
        parameters: zod_1.z.object({
            name: zod_1.z.string().describe('The name of the person to greet'),
            language: zod_1.z
                .string()
                .describe('Language code (e.g., "en", "es", "fr", "de")'),
        }),
        outputSchema: zod_1.z.object({
            greeting: zod_1.z.string(),
            language: zod_1.z.string(),
            languageName: zod_1.z.string(),
        }),
        annotations: {
            title: 'Structured Greeting Tool',
            destructiveHint: false,
            readOnlyHint: true,
            idempotentHint: true,
            openWorldHint: false,
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], GreetingTool.prototype, "sayHelloStructured", null);
exports.GreetingTool = GreetingTool = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], GreetingTool);
//# sourceMappingURL=greeting.tool.js.map