#!/usr/bin/env node
import { Context } from '../../src';
declare class MockUserRepository {
    findByName(name: string): Promise<{
        id: string;
        name: string;
        orgMemberships: {
            orgId: string;
            organization: {
                name: string;
            };
        }[];
    }>;
}
export declare class GreetingTool {
    private readonly userRepository;
    constructor(userRepository: MockUserRepository);
    sayHello({ name }: {
        name: string;
    }, context: Context): Promise<{
        content: {
            type: string;
            text: string;
        }[];
    }>;
}
export declare class AppModule {
}
export {};
//# sourceMappingURL=server-stateful-fastify.d.ts.map