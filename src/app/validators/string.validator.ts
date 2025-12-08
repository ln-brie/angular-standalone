import { FormControl, ValidationErrors } from "@angular/forms"

export function checkNomValidator(field: FormControl): ValidationErrors | null {
    const value = field.value[0] ?? ''
    if (field.value[0] >= 'A' && field.value[0] < 'Z') {
        return null
    }
    return {
        majuscule: "Première lettre obligatoirement en majuscule"
    }
}