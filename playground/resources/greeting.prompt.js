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
exports.GreetingPrompt = void 0;
const common_1 = require("@nestjs/common");
const src_1 = require("../../src");
const zod_1 = require("zod");
let GreetingPrompt = class GreetingPrompt {
    constructor() { }
    getGreetingInstructions({ name, language }) {
        const result = {
            description: 'Greet users in their native languages!',
            messages: [
                {
                    role: 'user',
                    content: {
                        type: 'text',
                        text: `Greet ${name} in their preferred language: ${language}`,
                    },
                },
            ],
        };
        return result;
    }
};
exports.GreetingPrompt = GreetingPrompt;
__decorate([
    (0, src_1.Prompt)({
        name: 'multilingual-greeting-guide',
        description: 'Simple instruction for greeting users in their native languages',
        parameters: zod_1.z.object({
            name: zod_1.z.string().describe('The name of the person to greet'),
            language: zod_1.z.string().describe('The language to use for the greeting'),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GreetingPrompt.prototype, "getGreetingInstructions", null);
exports.GreetingPrompt = GreetingPrompt = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __metadata("design:paramtypes", [])
], GreetingPrompt);
//# sourceMappingURL=greeting.prompt.js.map