export declare class GreetingPrompt {
    constructor();
    getGreetingInstructions({ name, language }: {
        name: any;
        language: any;
    }): {
        description: string;
        messages: {
            role: string;
            content: {
                type: string;
                text: string;
            };
        }[];
    };
}
//# sourceMappingURL=greeting.prompt.d.ts.map