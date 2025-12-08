import { Component } from '@angular/core';
import { Commentaire } from '../../../models/commentaire';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { checkNomValidator } from '../../../validators/string.validator';
import { Personne } from '../../../models/personne';

@Component({
  selector: 'app-comment',
  imports: [ReactiveFormsModule],
  templateUrl: './comment.html',
  styleUrl: './comment.css',
})
export class CommentComponent {
  personnes: Personne[] = []
  commentForm: FormGroup

  constructor(private fb: FormBuilder) {
    this.commentForm = this.fb.group({
      nom: ['', [Validators.required, checkNomValidator]],
      prenom: ['', [Validators.required, Validators.pattern(/^[A-Z]{1}[a-z ]{2,29}$/)]],
      commentaires: this.fb.array([])
    })
  }

  get nom() {
    return this.commentForm.controls["nom"]
  }
  get prenom() {
    return this.commentForm.controls["prenom"]
  }

  get commentaires() {
    return this.commentForm.controls["commentaires"] as FormArray
  }

  afficher() {
    console.log(this.commentForm.value)
    this.personnes.push(this.commentForm.value as Personne)
    this.commentForm.reset()
    this.commentaires.clear()
  }

  addComment() {
    this.commentaires.push([this.fb.group({
      titre: ["", Validators.required],
      contenu: ["", Validators.required],
      categorie: ["", Validators.required],
    })])
  }

  deleteComment(index: number) {
    this.commentaires.removeAt(index)
  }

}
