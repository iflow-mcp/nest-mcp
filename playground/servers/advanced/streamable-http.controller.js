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
var StreamableHttpController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StreamableHttpController = void 0;
const common_1 = require("@nestjs/common");
const mcp_streamable_http_service_1 = require("../../../src/mcp/services/mcp-streamable-http.service");
let StreamableHttpController = StreamableHttpController_1 = class StreamableHttpController {
    constructor(mcpStreamableHttpService) {
        this.mcpStreamableHttpService = mcpStreamableHttpService;
        this.logger = new common_1.Logger(StreamableHttpController_1.name);
    }
    async handlePostRequest(req, res, body) {
        await this.mcpStreamableHttpService.handlePostRequest(req, res, body);
    }
    async handleGetRequest(req, res) {
        await this.mcpStreamableHttpService.handleGetRequest(req, res);
    }
    async handleDeleteRequest(req, res) {
        await this.mcpStreamableHttpService.handleDeleteRequest(req, res);
    }
};
exports.StreamableHttpController = StreamableHttpController;
__decorate([
    (0, common_1.Post)('/mcp'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], StreamableHttpController.prototype, "handlePostRequest", null);
__decorate([
    (0, common_1.Get)('/mcp'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], StreamableHttpController.prototype, "handleGetRequest", null);
__decorate([
    (0, common_1.Delete)('/mcp'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], StreamableHttpController.prototype, "handleDeleteRequest", null);
exports.StreamableHttpController = StreamableHttpController = StreamableHttpController_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [mcp_streamable_http_service_1.McpStreamableHttpService])
], StreamableHttpController);
//# sourceMappingURL=streamable-http.controller.js.map