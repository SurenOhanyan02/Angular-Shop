import {Component, OnInit, output} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-product-filter',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './product-filter.component.html',
  styleUrl: './product-filter.component.scss',
})
export class ProductFilterComponent implements OnInit {
   filterChanged = output<{
    search: string;
    category: string;
    sort: string;
  }>();

  form = new FormGroup({
    search: new FormControl(''),
    category: new FormControl('all'),
    sort: new FormControl('default')
  });

  ngOnInit() {
    this.form.valueChanges.subscribe(value => {
      this.filterChanged.emit({
        search: value.search || '',
        category: value.category || 'all',
        sort: value.sort || 'default'
      });
    });
  }

}
