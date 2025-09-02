import { HttpService } from '@nestjs/axios';
export declare class AppService {
    private readonly http;
    constructor(http: HttpService);
    createCustomer(name: string, email: string): Promise<any>;
}
