import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  standalone :true,
  styleUrl: './app.scss'
})
export class App {
  name ="Abhishek";
  imageUrl = 'https://i0.wp.com/picjumbo.com/wp-content/uploads/beautiful-fall-nature-scenery-free-image.jpeg?w=600&quality=80';
  id = 2;
  isButtonDisabled = false;

  message = '';

  updateMessage() {
    this.message = 'Employee details saved successfully!';
  }

}
