import { Logger, OnModuleInit } from '@nestjs/common';
import { McpSseService } from '../../../src/mcp/services/mcp-sse.service';
export declare class SseController implements OnModuleInit {
    readonly mcpSseService: McpSseService;
    readonly logger: Logger;
    constructor(mcpSseService: McpSseService);
    onModuleInit(): void;
    sse(rawReq: any, rawRes: any): Promise<void>;
    messages(rawReq: any, rawRes: any, body: unknown): Promise<void>;
}
//# sourceMappingURL=sse.controller.d.ts.map