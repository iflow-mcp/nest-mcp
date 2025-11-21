import { Logger } from '@nestjs/common';
import { McpStreamableHttpService } from '../../../src/mcp/services/mcp-streamable-http.service';
export declare class StreamableHttpController {
    readonly mcpStreamableHttpService: McpStreamableHttpService;
    readonly logger: Logger;
    constructor(mcpStreamableHttpService: McpStreamableHttpService);
    handlePostRequest(req: any, res: any, body: unknown): Promise<void>;
    handleGetRequest(req: any, res: any): Promise<void>;
    handleDeleteRequest(req: any, res: any): Promise<void>;
}
//# sourceMappingURL=streamable-http.controller.d.ts.map