import { Component, ViewChild } from '@angular/core';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Investment Dashboard';
  
  @ViewChild(DashboardComponent) dashboard!: DashboardComponent;

  onRefresh(): void {
    if (this.dashboard) {
      this.dashboard.onRefreshData();
    }
  }
}
