import type { Request } from 'express';
import type { McpRequestWithUser } from '../../src';
import { Context } from '../../src';
export declare class GreetingTool {
    constructor();
    greetLoggedInUser(args: any, context: Context, request: McpRequestWithUser): Promise<string | {
        content: {
            type: string;
            text: string;
        }[];
    }>;
    greetWorld(): string;
    sayHello({ name, language }: {
        name: any;
        language: any;
    }, context: Context, request: Request): Promise<string>;
    sayHelloElicitation({ name }: {
        name: any;
    }, context: Context, request: Request): Promise<{
        content: {
            type: string;
            text: string;
        }[];
    }>;
    sayHelloStructured({ name, language }: {
        name: any;
        language: any;
    }, context: Context, request: Request): Promise<{
        structuredContent: {
            greeting: string;
            language: any;
            languageName: any;
        };
        content: {
            type: string;
            text: string;
        }[];
    } | {
        content: {
            type: string;
            text: string;
        }[];
    }>;
}
//# sourceMappingURL=greeting.tool.d.ts.map