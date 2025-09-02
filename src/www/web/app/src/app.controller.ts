import { Controller, Get, Header, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Header('Content-Type', 'text/html; charset=utf-8')
  getHello(): string {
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

  @Post('/submit')
  @Header('Content-Type', 'text/html; charset=utf-8')
  async submit(@Body('name') name: string, @Body('email') email: string) {
    try {
      const created = await this.appService.createCustomer(name, email);
      return `
        <html><body>
          <h2>登録完了</h2>
          <pre>${JSON.stringify(created, null, 2)}</pre>
          <p><a href="/">戻る</a></p>
        </body></html>
      `;
    } catch (e) {
      return `
        <html><body>
          <h2>登録失敗</h2>
          <pre>${String(e)}</pre>
          <p><a href="/">戻る</a></p>
        </body></html>
      `;
    }
  }
}
