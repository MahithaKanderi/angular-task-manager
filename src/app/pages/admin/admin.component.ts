import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="admin-card">
      <div class="icon">⚙</div>
      <p class="eyebrow">ADMINISTRATION</p>
      <h1>Admin page</h1>
      <p>This page is loaded lazily and protected by the Admin Guard.</p>
      <div class="info"><strong>Route:</strong> /admin</div>
      <div class="info"><strong>Guard:</strong> adminGuard</div>
      <a routerLink="/">← Back to Task Manager</a>
    </section>
  `,
  styles: [`
    .admin-card{max-width:650px;margin:45px auto;background:white;border:1px solid #e8edf5;border-radius:18px;padding:38px;text-align:center;box-shadow:0 8px 25px #26395a0a}
    .icon{width:58px;height:58px;border-radius:17px;background:#eff0ff;color:#5c61df;display:grid;place-items:center;font-size:26px;margin:0 auto 20px}
    .eyebrow{font-size:10px;letter-spacing:1.5px;color:#777de1;font-weight:700}
    h1{font:800 30px Manrope;color:#182849;margin:8px 0}
    p{color:#8490a5;line-height:1.6}
    .info{background:#f7f8fc;padding:12px;border-radius:9px;text-align:left;margin:10px 0;color:#59667e;font-size:13px}
    a{display:inline-block;margin-top:22px;color:#5b60dc;text-decoration:none;font-weight:700}
  `]
})
export class AdminComponent {}
