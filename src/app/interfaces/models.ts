import { User } from '../interfaces/user';
export interface OAuthLogin {
    grant_type: 'password' | 'google' | 'facebook' | 'instagram' | 'twitter' | 'other';
    client_id: number;
    client_secret: string;
    email?: string;
    password?: string;
    scopes?: string;
    extern_id?: number | string;
    accessToken?: string;
}

export interface OAuthSignup {
    extern_id?: number;
    name: string;
    first_name: string;
    last_name: string;
    email: string;
    media?: Media;
    lang: string;
    gender?: string;
    password?: string;
    client_id: number;
    client_secret: string;
    grant_type: 'password' | 'google' | 'facebook' | 'instagram' | 'twitter' | 'other';
    scopes: string;
}

export interface TokenFirebase {
    userId?: string;
    pushToken?: string;
}

export interface GoogleLogin {
    accessToken: string;
    expires: number;
    expires_in: number;
    email: string;
    userId: number;
    displayName: string;
    familyName: string;
    givenName: string;
    imageUrl: string;
}

export interface FacebookLogin {
    id: number;
    name: string;
    first_name: string;
    last_name: string;
    gender: string;
    email: string;
    picture: {
        data: {
            height: number;
            is_silhouette: boolean;
            url: string;
            width: number;
        }
    };
}

export interface FacebookImg {
    data: {
        height: number;
        is_silhouette: boolean;
        url: string;
        width: number;
    };
}

export interface PageInterface {
    title: string;
    name: string;
    icon: string;
    logsOut?: boolean;
    url?: any;
    className?: string;
}

export interface Sesion {
    status?: string;
    mensaje?: string;
    token?: string;
    authCode?: string;
    datos?: User;
}


export interface ParamsDatos {
    paramID: number;
    nombre: string;
    descripcion: string;
    opciones: string;
}

export interface Enterprise {
    empresaID?: string;
    rut?: string;
    razonSocial?: string;
    direccion?: string;
    ciudad?: string;
    comunida?: string;
    giro?: string;
    flotaDesc?: string;
    flotaCant?: number;
    email?: string;
}

export interface Fleet {
    flotaID?: string;
    empresaID?: string;
    patente?: string;
    tipoID?: string;
    tipo?: string;
    ano?: number;
    motor?: string;
    chasis?: string;
    padron?: string;
    perCircu?: string;
    revTec?: string;
    soap?: string;
    imgFrontID?: string;
    imgFront?: Media;
}

export interface CatPhone {
    id: number;
    user_id: number;
    phone?: string;
}

export interface CatEmail {
    id: number;
    user_id: number;
    email?: string;
}

export interface UserPermissions {
    id?: number;
    show_main_email: boolean;
    show_alternative_emails: boolean;
    show_main_phone: boolean;
    show_alternative_phones: boolean;
    show_address: boolean;
    receive_mail_adds: boolean;
}

export interface UserContact {
    id: number;
    name: string;
    contact?: UserContactDetail;
}

export interface UserContactDetail {
    email?: string;
    emails: CatEmail[];
    phone: string;
    phones: CatPhone[];
    address?: Address;
}

export interface Post {
    id: number;
    user_id: number;
    user: User;
    description: string;
    state: 'found' | 'lost' | 'on_adoption' | 'on_sale' | 'on_hold' | 'other';
    direction_id?: number;
    direction?: Direction;
    direction_accuracy: number;
    created_at?: string;
    updated_at?: string;
    media?: Media[];
}

export interface Media {
    id?: number;
    type?: 'img' | 'video' | 'link' | 'other';
    url?: string;
    alt?: string;
    width?: number;
    height?: number;
    format?: string;
}

export interface WayPoint {
    location: {
        lat: number;
        lng: number;
    };
    tarea?: string;
    stopover: boolean;
}

export interface Marker {
    id?: string;
    localidadID?: any;
    position: {
        lat: number;
        lng: number;
    };
    setMap?: any;
    tarea?: string;
    map?: any;
    title: string;
}

export interface SocialLink {
    id?: number;
    extern_id?: number;
    grant_type?: 'password' | 'google' | 'facebook' | 'instagram' | 'twitter' | 'other';
}

export interface Address {
    id?: number;
    country?: string;
    administrative_area_level_1?: string; // Estado
    administrative_area_level_2?: string; // Ciudad
    route?: string;
    street_number?: string;
    postal_code?: number;
    lat?: string;
    lng?: string;
}

export interface Direction {
    id?: number;
    country?: string;
    administrative_area_level_1?: string; // Estado
    administrative_area_level_2?: string; // Ciudad
    route?: string;
    street_number?: string;
    postal_code?: number;
    lat?: string;
    lng?: string;
}

export interface Ubication {
    name: string;
    direction: Direction;
    latLng: {
        lat: number;
        lng: number;
    };
}

export interface UserRegistrationId {
    id_usuario?: number;
    id_registration?: string;
}

export interface Pagination {
    current_page?: number;
    data?: any[];
    first_page_url?: string;
    from?: number;
    last_page?: number;
    last_page_url?: string;
    next_page_url?: string;
    path?: string;
    per_page?: number;
    prev_page_url?: number;
    to?: number;
    total?: number;
}
