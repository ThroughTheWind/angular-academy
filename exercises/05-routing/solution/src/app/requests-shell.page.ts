import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-requests-shell-page',
  imports: [RouterOutlet],
  template: `
    <section class="route-panel">
      <h2>Nested request routes</h2>
      <p>
        The request list, detail, and edit screens now live under one shared feature branch. That keeps the URL
        structure aligned with the request workflow instead of scattering related screens across the top level.
      </p>

      <router-outlet />
    </section>
  `,
})
export class RequestsShellPageComponent {}