import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inscritos } from './inscritos';

describe('Inscritos', () => {
  let component: Inscritos;
  let fixture: ComponentFixture<Inscritos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inscritos],
    }).compileComponents();

    fixture = TestBed.createComponent(Inscritos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
