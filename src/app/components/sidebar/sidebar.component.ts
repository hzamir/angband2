import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="sidebar">

      <ul class="nav-menu">
        <li class="nav-item">
          <a routerLink="/hello" routerLinkActive="active" class="nav-link">
            Hello
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/help" routerLinkActive="active" class="nav-link">
            Help
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/other" routerLinkActive="active" class="nav-link">
            Other
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/shape" [queryParams]="{id: '1'}" routerLinkActive="active" class="nav-link">
            Shape 1
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/shape" [queryParams]="{id: '2'}" routerLinkActive="active" class="nav-link">
            Shape 2
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/grid" [queryParams]="{id: '1'}" routerLinkActive="active" class="nav-link">
            Grid 1
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/grid" [queryParams]="{id: '2'}" routerLinkActive="active" class="nav-link">
            Grid 2
          </a>
        </li>
      </ul>
    </nav>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      height: 100vh;
      background: var(--bright-blue);
      color: white;
      position: fixed;
      left: 0;
      top: 0;
      box-shadow: 2px 0 5px rgba(0,0,0,0.1);
      z-index: 1000;
    }

    .sidebar-header {
      padding: 1.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.2);
    }

    .sidebar-header h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .nav-menu {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .nav-item {
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .nav-link {
      display: block;
      padding: 1rem 1.5rem;
      color: white;
      text-decoration: none;
      transition: background-color 0.3s ease;
      font-weight: 500;
    }

    .nav-link:hover {
      background: rgba(255,255,255,0.1);
    }

    .nav-link.active {
      background: rgba(255,255,255,0.2);
      border-left: 4px solid white;
    }

    @media screen and (max-width: 768px) {
      .sidebar {
        width: 100%;
        height: auto;
        position: relative;
      }
      
      .nav-menu {
        display: flex;
        justify-content: space-around;
      }
      
      .nav-item {
        border-bottom: none;
        border-right: 1px solid rgba(255,255,255,0.1);
      }
      
      .nav-item:last-child {
        border-right: none;
      }
    }
  `]
})
export class SidebarComponent {}
