export interface MenuItem {
    name?: string;
    link?: string;
    side: boolean;
    type?: 'delete' | 'edit' | 'show' | 'save' | 'home' | 'back' | 'add';
    onClick?: () => void;
}
