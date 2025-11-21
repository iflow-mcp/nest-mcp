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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SseController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SseController = void 0;
const common_1 = require("@nestjs/common");
const mcp_sse_service_1 = require("../../../src/mcp/services/mcp-sse.service");
let SseController = SseController_1 = class SseController {
    constructor(mcpSseService) {
        this.mcpSseService = mcpSseService;
        this.logger = new common_1.Logger(SseController_1.name);
    }
    onModuleInit() {
        this.mcpSseService.initialize();
    }
    async sse(rawReq, rawRes) {
        return this.mcpSseService.createSseConnection(rawReq, rawRes, 'messages', '');
    }
    async messages(rawReq, rawRes, body) {
        await this.mcpSseService.handleMessage(rawReq, rawRes, body);
    }
};
exports.SseController = SseController;
__decorate([
    (0, common_1.Get)('/sse'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SseController.prototype, "sse", null);
__decorate([
    (0, common_1.Post)('/messages'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], SseController.prototype, "messages", null);
exports.SseController = SseController = SseController_1 = __decorate([
    (0, common_1.Controller)({
        version: common_1.VERSION_NEUTRAL,
    }),
    __metadata("design:paramtypes", [mcp_sse_service_1.McpSseService])
], SseController);
//# sourceMappingURL=sse.controller.js.map