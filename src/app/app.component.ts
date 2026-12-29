import { Component } from '@angular/core';
import {
  RouterLink,
  RouterOutlet,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/">
        <span class="brand-mark">✓</span>
        <span>TaskFlow</span>
      </a>
      <nav>
        <a routerLink="/" routerLinkActive="active"
          [routerLinkActiveOptions]="{exact:true}">Tasks</a>
        <a routerLink="/admin" routerLinkActive="active">Admin</a>
      </nav>
    </header>

    <main class="page-shell">
      <router-outlet></router-outlet>
    </main>

    <footer>Angular Task Manager · Elementary Practical Project</footer>
  `,
  styles: [`
    .topbar {
      height:72px;
      background:#fff;
      border-bottom:1px solid #e8edf5;
      display:flex;
      align-items:center;
      justify-content:space-between;
      padding:0 6%;
    }
    .brand {
      display:flex;
      align-items:center;
      gap:10px;
      color:#182849;
      text-decoration:none;
      font-weight:800;
      font-size:21px;
    }
    .brand-mark {
      display:grid;
      place-items:center;
      background:#5b61e8;
      color:white;
      width:34px;
      height:34px;
      border-radius:11px;
    }
    nav { display:flex; gap:12px; }
    nav a {
      color:#68758d;
      text-decoration:none;
      padding:10px 15px;
      border-radius:9px;
      font-weight:600;
    }
    nav a.active, nav a:hover {
      background:#eef0ff;
      color:#4e55d8;
    }
    .page-shell {
      max-width:1120px;
      margin:42px auto;
      padding:0 22px;
      min-height:calc(100vh - 150px);
    }
    footer {
      text-align:center;
      color:#9aa4b5;
      padding:24px;
      font-size:13px;
    }
  `]
})
export class AppComponent {}
