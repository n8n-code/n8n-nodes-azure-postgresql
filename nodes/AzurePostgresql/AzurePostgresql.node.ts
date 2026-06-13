import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzurePostgresql implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure PostgreSQL',
                name: 'N8nDevAzurePostgresql',
                icon: { light: 'file:./azure-postgresql.png', dark: 'file:./azure-postgresql.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure management API enables CRUD operations for PostgreSQL servers, databases, firewall rules, VNET rules, and security alerts.',
                defaults: { name: 'Azure PostgreSQL' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzurePostgresqlApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
