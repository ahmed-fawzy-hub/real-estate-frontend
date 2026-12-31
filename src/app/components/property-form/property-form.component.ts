import { Component } from '@angular/core';
import { PropertyService } from '../../property.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './property-form.component.html',
  styleUrl: './property-form.component.css'
})
export class PropertyFormComponent {

  property: any = { title: '', description: '', price: 0, size: 0, location: '' };

  constructor(
    private propertyService: PropertyService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.propertyService.getProperty(+id).subscribe(data => {
        this.property = data;
      });
    }
  }

  saveProperty(): void {
    if (this.property.id) {
      this.propertyService.updateProperty(this.property.id, this.property).subscribe(() => {
        this.router.navigate(['/properties']);
      });
    } else {
      this.propertyService.createProperty(this.property).subscribe(() => {
        this.router.navigate(['/properties']);
      });
    }
  }
  onFileChange(event: any) {
    const files = event.target.files;
    this.property.images = [];
    for (let i = 0; i < files.length; i++) {
      this.property.images.push(files[i]);
    }
  }
  

}
