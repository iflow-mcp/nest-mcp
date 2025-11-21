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
exports.GreetingResource = void 0;
const common_1 = require("@nestjs/common");
const src_1 = require("../../src");
let GreetingResource = class GreetingResource {
    constructor() { }
    getLanguagesInformalGreetings({ uri }) {
        const languages = {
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
        const result = {
            contents: [
                {
                    uri: uri,
                    mimeType: 'application/json',
                    text: JSON.stringify(languages, null, 2),
                },
            ],
        };
        return result;
    }
    getUserLanguage({ uri, name }) {
        const users = {
            alice: 'en',
            carlos: 'es',
            marie: 'fr',
            hans: 'de',
            yuki: 'ja',
            'min-jun': 'ko',
            wei: 'zh',
            sofia: 'it',
            joão: 'pt',
        };
        const language = users[name.toLowerCase()] || 'en';
        const result = {
            contents: [
                {
                    uri: uri,
                    mimeType: 'application/json',
                    text: JSON.stringify({ name, language }, null, 2),
                },
            ],
        };
        return result;
    }
};
exports.GreetingResource = GreetingResource;
__decorate([
    (0, src_1.Resource)({
        name: 'languages-informal-greetings',
        description: 'Languages and their informal greeting phrases',
        mimeType: 'application/json',
        uri: 'mcp://languages/informal-greetings',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GreetingResource.prototype, "getLanguagesInformalGreetings", null);
__decorate([
    (0, src_1.ResourceTemplate)({
        name: 'user-language',
        description: "Get a specific user's preferred language",
        mimeType: 'application/json',
        uriTemplate: 'mcp://users/{name}',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GreetingResource.prototype, "getUserLanguage", null);
exports.GreetingResource = GreetingResource = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __metadata("design:paramtypes", [])
], GreetingResource);
//# sourceMappingURL=greeting.resource.js.map