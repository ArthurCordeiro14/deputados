import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DeputadoService } from '../model/deputado-service';


@Component({
  selector: 'app-busca',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './busca.html',
  styleUrls: ['./busca.css']
})
export class Busca {

 form!: FormGroup
 deputados: any[] = []
 carregando= false
 erro=''
 constructor(private fb: FormBuilder, private deputadoService: DeputadoService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  buscar(): void {
    this.deputados = [];
    this.erro = '';
    this.carregando = true;

    if (this.form.invalid) {
      this.erro = 'Preencha o campo antes de buscar.';
      this.carregando = false;
      return;
    }

    const nome = this.form.value.nome;
    this.deputadoService.buscarDeputadosPorNome(nome).subscribe({
      next: (res) => {
        this.deputados = res.dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Erro ao buscar deputados. Tente novamente.';
        this.carregando = false;
      }
    });
  }
}