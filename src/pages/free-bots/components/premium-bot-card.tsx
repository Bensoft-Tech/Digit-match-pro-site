import React, { useState } from 'react';
import { localize } from '@deriv-com/translations';
import Button from '@/components/shared_ui/button';
import Text from '@/components/shared_ui/text';
import Badge from '@/components/shared_ui/badge';
import '../free-bots.scss';

const PremiumBotCard = () => {
    const [isLoading, setIsLoading] = useState(false);

    const handleGetBotClick = () => {
        setIsLoading(true);
        const email = 'digitmatchsummerpro@gmail.com';
        const subject = encodeURIComponent('Digit Match Summer Bot Purchase');
        const body = encodeURIComponent('Hello , i want to buy this bot  please guide me ');
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        
        // Reset loading state after a short delay to allow email client to open
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };

    return (
        <div className='free-bots__card free-bots__card--premium'>
            <div className='free-bots__card-header'>
                <div className='free-bots__card-badge-wrapper'>
                    <Badge type='contained' background_color='orange' label={localize('Premium')} size='medium' rounded_corners={4} className='free-bots__premium-badge' />
                </div>
                <div className='free-bots__card-price'>
                    <Text size='s' weight='bold' color='colored-background'>
                        $150
                    </Text>
                </div>
            </div>
            <Text as='h3' size='s' weight='bold' className='free-bots__card-title'>
                {localize('Digit Match Summer')}
            </Text>
            <Button
                text={localize('Get Tool')}
                onClick={handleGetBotClick}
                zaffre
                rounded
                has_effect
                medium
                className='free-bots__card-button'
                is_loading={isLoading}
                disabled={isLoading}
            />
        </div>
    );
};

export default PremiumBotCard;

