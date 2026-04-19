import Light from '../../../assets/img/reico-logo-1.png';
import Dark from '../../../assets/img/reico-logo-2.png';

const Logo = ({className = ''}) => {

    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const logoSrc = colorScheme === 'dark' ? Dark : Light;

    return (
        <img 
            src={logoSrc} 
            alt="HX Logo" 
            className={`h-14 w-auto ${className || ''}`} 
        />
    );
}

export default Logo;