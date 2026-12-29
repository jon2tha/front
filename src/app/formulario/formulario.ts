
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private fb = inject(FormBuilder);
  enviado = false;

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
    correo: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    telefono: ['', [Validators.required, Validators.pattern(/^\+?[0-9 ]{7,15}$/)]],
    direccion: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  invalido(campo: 'nombre' | 'correo' | 'telefono' | 'direccion') {
    const control = this.form.controls[campo];
    return control.touched && control.invalid;
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.enviado = false;
      return;
    }
    console.log('Datos enviados:', this.form.getRawValue());
    this.enviado = true;
    this.form.reset();
  }
}
