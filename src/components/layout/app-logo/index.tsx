import './app-logo.scss';

export const AppLogo = () => {
    return (
        <div className='app-header__logo'>
            <img 
                src='/custom-logos/new-digitmatch-text.svg' 
                alt='Digit match Pro logo' 
                className='app-header__logo-image'
            />
        </div>
    );
};
