import { Component, signal } from '@angular/core';
import { RouterOutlet ,RouterModule} from '@angular/router'; 

@Component({
  selector: 'app-root',
  standalone:true, 
  imports: [RouterOutlet, RouterModule], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}


"styles"; [
              "src/styles.css",
              "node_modules/bootstrap/dist/css/bootstrap.min.css" 
            ]