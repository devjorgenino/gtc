import { FormGroup } from '@angular/forms';

export class ValidationService {
    static creditCardValidator(control) {
    	if(control === null || control.value === null){ return null };
        // Visa, MasterCard, American Express, Diners Club, Discover, JCB
        if (control.value.match(/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/)) {
            return null;
        } else {
            return { 'invalidCreditCard': true };
        }
    }
    static phoneValidator(control){
        if(control === null || control.value === null){ return null };
        if(control.value.match(/(\+?56)?(\s?)(0?9)(\s?)[987654]\d{7}$/i)){
            return null;
        }else{
            return { 'invalidPhone': true };
        }
    }
    static emailValidator(control) {
    	if(control === null || control.value === null){ return null };
        // RFC 2822 compliant regex
        if (control.value.match(/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/)) {
            return null;
        } else {
            return { 'invalidEmailAddress': true };
        }
      }
    
    static passwordValidator(control) {
    	if(control === null || control.value === null){ return null };
        // {6,100}           - Assert password is between 6 and 100 characters
        // (?=.*[0-9])       - Assert a string has at least one number
        if (control.value.match(/^(?=.*[0-9])[a-zA-Z0-9]{6,12}$/)) {
            return null;
        } else {
            return { 'invalidPassword': true };
        }
    }

    static rutValidator(control){
        if(control === null || control.value === null){ return null };
        var valor = control.value.replace('.','');
        valor = valor.replace('-','');
        // Despejar Guión
        valor = valor.replace('-','');
        
        // Aislar Cuerpo y Dígito Verificador
        let cuerpo = valor.slice(0,-1);
        let dv = valor.slice(-1).toUpperCase();

        // Formatear RUN
        control.value = cuerpo + '-'+ dv;

        // Si no cumple con el mínimo ej. (n.nnn.nnn)
        if(cuerpo.length < 7) {
            return { 'invalidRut': true };
        }

        // Calcular Dígito Verificador
        let suma = 0;
        let multiplo = 2;

        // Para cada dígito del Cuerpo
        for(let i=1;i<=cuerpo.length;i++) {
        
            // Obtener su Producto con el Múltiplo Correspondiente
            let index = multiplo * valor.charAt(cuerpo.length - i);
            
            // Sumar al Contador General
            suma = suma + index;
            
            // Consolidar Múltiplo dentro del rango [2,7]
            if(multiplo < 7) { multiplo = multiplo + 1; } else { multiplo = 2; }
    
        }

        // Calcular Dígito Verificador en base al Módulo 11
        let dvEsperado = 11 - (suma % 11);

        // Casos Especiales (0 y K)
        dv = (dv == 'K')?10:dv;
        dv = (dv == 0)?11:dv;
        
        // Validar que el Cuerpo coincide con su Dígito Verificador
        if(dvEsperado != dv) {
            return { 'invalidRut': true };
        }
        
        return null;
    }

    static MustMatch(controlName: string, matchingControlName: string) {
        return (formGroup: FormGroup) => {
            const control = formGroup.controls[controlName];
            const matchingControl = formGroup.controls[matchingControlName];
    
            if (matchingControl.errors && !matchingControl.errors.mustMatch) {
                return;
            }
            if (control.value !== matchingControl.value) {
                matchingControl.setErrors({ mustMatch: true });
            } else {
                matchingControl.setErrors(null);
            }
        }
    }
}