import { Media } from './models';

export interface User {
  userID?: string;
  userName?: string;
  password?: string;
  nombres?: string;
  apPaterno?: string;
  perfil?: string;
  apMaterno?: string;
  cargo?: string;
  email?: string;
  celular?: string;
  appToken?: string;
  estadoCod?: string;
  empresaRut?: string;
  empresaRSoc?: string;
  empresaDireccion?: string;
  empresaCiudad?: string;
  empresaComuna?: string;
  empresaEmail?: string;
  empresaGiro?: string;
  flotaDesc?: string;
  flotaCant?: string;
  camionPPV?: string;
  camionAno?: string;
  camionMotor?: string;
  camionChasis?: string;
  camionTipo?: string;
  camionMarca?: string;
  camionModelo?: string;
  ramplaPPV?: string;
  ramplaAno?: string;
  ramplaMotor?: string;
  ramplaChasis?: string;
  ramplaTipo?: string;
  ramplaMarca?: string;
  ramplaModelo?: string;
  authToken?: string;
  avatar?: Media;
  status?: number;
  /*
  grant_type?: 'password' | 'google' | 'facebook' | 'instagram' | 'twitter' | 'other';
  lang?: string;
  role?: 'visitor' | 'user' | 'admin' | 'other';
  address_id?: number;
  address?: Address;
  social_links?: SocialLink[];*/
}
