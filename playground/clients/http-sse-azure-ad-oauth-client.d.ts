interface AuthConfig {
    serverUrl: string;
    clientId: string;
    clientSecret: string;
    authBaseUrl?: string;
    redirectUri?: string;
}
interface TokenResponse {
    access_token: string;
    token_type: string;
    expires_in: number;
    refresh_token?: string;
    scope?: string;
}
declare class AzureADOAuthClient {
    private config;
    constructor(config: AuthConfig);
    getAuthorizationUrl(state?: string, codeChallenge?: string): string;
    exchangeCodeForToken(code: string, state: string, codeVerifier?: string): Promise<TokenResponse>;
    private mcpRequest;
    listTools(accessToken: string): Promise<any>;
    callTool(accessToken: string, name: string, args?: any): Promise<any>;
    listResources(accessToken: string): Promise<any>;
    readResource(accessToken: string, uri: string): Promise<any>;
    listPrompts(accessToken: string): Promise<any>;
    getPrompt(accessToken: string, name: string, args?: any): Promise<any>;
}
export { AzureADOAuthClient };
export type { AuthConfig };
//# sourceMappingURL=http-sse-azure-ad-oauth-client.d.ts.map