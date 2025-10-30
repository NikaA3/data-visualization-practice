import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrichmentTable } from './enrichment-table';

describe('EnrichmentTable', () => {
  let component: EnrichmentTable;
  let fixture: ComponentFixture<EnrichmentTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrichmentTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnrichmentTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
