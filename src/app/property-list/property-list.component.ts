import { Component } from '@angular/core';
import { PropertyService } from '../property.service';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [],
  templateUrl: './property-list.component.html',
  styleUrl: './property-list.component.css'
})
export class PropertyListComponent {

  properties: any[] = [];

  constructor(private propertyService: PropertyService) {}

  ngOnInit(): void {
    this.propertyService.getProperties().subscribe(data => {
      this.properties = data;
    });
  }

  deleteProperty(id: number): void {
    this.propertyService.deleteProperty(id).subscribe(() => {
      this.properties = this.properties.filter(p => p.id !== id);
    });
  }
}
