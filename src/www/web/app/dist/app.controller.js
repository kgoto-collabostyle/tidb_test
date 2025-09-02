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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
let AppController = class AppController {
    constructor(appService) {
        this.appService = appService;
    }
    getHello() {
        return `
      <!DOCTYPE html>
      <html>
        <head><meta charset="UTF-8"><title>Hello Nest</title></head>
        <body>
          <h1>Hello World from NestJS!</h1>
          <p>下のフォームから Django API 経由で TiDB に登録します。</p>
          <form method="POST" action="/submit">
            <div>
              <label>名前: <input name="name" required /></label>
            </div>
            <div>
              <label>メール: <input name="email" type="email" required /></label>
            </div>
            <button type="submit">登録</button>
          </form>
        </body>
      </html>
    `;
    }
    async submit(name, email) {
        try {
            const created = await this.appService.createCustomer(name, email);
            return `
        <html><body>
          <h2>登録完了</h2>
          <pre>${JSON.stringify(created, null, 2)}</pre>
          <p><a href="/">戻る</a></p>
        </body></html>
      `;
        }
        catch (e) {
            return `
        <html><body>
          <h2>登録失敗</h2>
          <pre>${String(e)}</pre>
          <p><a href="/">戻る</a></p>
        </body></html>
      `;
        }
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Header)('Content-Type', 'text/html; charset=utf-8'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AppController.prototype, "getHello", null);
__decorate([
    (0, common_1.Post)('/submit'),
    (0, common_1.Header)('Content-Type', 'text/html; charset=utf-8'),
    __param(0, (0, common_1.Body)('name')),
    __param(1, (0, common_1.Body)('email')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "submit", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [app_service_1.AppService])
], AppController);
//# sourceMappingURL=app.controller.js.map